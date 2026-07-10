"""
update_scholar_data.py
======================
Fetches publication and citation data from the OpenAlex API (free, no API key needed)
and writes it to public/scholar_data.json for the portfolio site to consume.

OpenAlex is used because:
  - It is free and open (no API key required for polite use)
  - It reliably indexes academic publications across all venues
  - Google Scholar has no public API and actively blocks automated scraping

Run manually:  python scripts/update_scholar_data.py
Run in CI:     Triggered by .github/workflows/update_scholar.yml
"""

import json
import os
import sys
import time
from collections import defaultdict
from datetime import datetime, timezone

import requests

# ── Configuration ──────────────────────────────────────────────────────────────
AUTHOR_NAME   = "Muhammad Furqan Rasyid"
OPENALEX_BASE = "https://api.openalex.org"
OUTPUT_FILE   = os.path.join(os.path.dirname(__file__), "..", "public", "scholar_data.json")
EMAIL_HINT    = "portfolio-bot@github.com"   # Polite-pool header for OpenAlex
# ───────────────────────────────────────────────────────────────────────────────


def get(url: str, params: dict = {}) -> dict:
    """GET with retry, polite-pool header, and basic error handling."""
    headers = {"User-Agent": f"AcademicPortfolioBot/1.0 (mailto:{EMAIL_HINT})"}
    for attempt in range(3):
        try:
            resp = requests.get(url, params=params, headers=headers, timeout=20)
            if resp.status_code == 429:
                wait = int(resp.headers.get("Retry-After", 10))
                print(f"Rate limited – waiting {wait}s …")
                time.sleep(wait)
                continue
            resp.raise_for_status()
            return resp.json()
        except requests.RequestException as exc:
            print(f"Attempt {attempt + 1} failed: {exc}")
            time.sleep(5)
    raise RuntimeError(f"Failed to fetch {url} after 3 attempts")


def find_author_id(name: str) -> str | None:
    """Search OpenAlex for the author and return their OpenAlex ID."""
    print(f"Searching OpenAlex for author: {name}")
    data = get(f"{OPENALEX_BASE}/authors", {
        "search": name,
        "per-page": 5
    })
    results = data.get("results", [])
    if not results:
        print("  No author found.")
        return None
    # Pick the first result whose display_name closely matches
    for author in results:
        display = author.get("display_name", "")
        if name.lower() in display.lower() or display.lower() in name.lower():
            author_id = author["id"].split("/")[-1]   # e.g. "A2208187700"
            print(f"  Found: {display}  (id={author_id})")
            print(f"  Works count: {author.get('works_count', '?')}")
            return author_id
    # Fall back to first result
    author_id = results[0]["id"].split("/")[-1]
    print(f"  Using first result: {results[0].get('display_name')}  (id={author_id})")
    return author_id


def fetch_works(author_id: str) -> list[dict]:
    """Fetch all works for the given author from OpenAlex."""
    print(f"Fetching works for author {author_id} …")
    works = []
    cursor = "*"
    page = 1
    while cursor:
        data = get(f"{OPENALEX_BASE}/works", {
            "filter": f"author.id:{author_id}",
            "per-page": 100,
            "cursor": cursor,
            "sort": "publication_year:desc",
            "select": "id,title,authorships,primary_location,publication_year,cited_by_count,type,concepts,doi"
        })
        batch = data.get("results", [])
        works.extend(batch)
        meta = data.get("meta", {})
        cursor = meta.get("next_cursor")
        print(f"  Page {page}: fetched {len(batch)} works (total so far: {len(works)})")
        page += 1
        time.sleep(0.3)   # Polite pacing
    print(f"Total works fetched: {len(works)}")
    return works


def build_tags(concepts: list[dict]) -> list[str]:
    """Convert OpenAlex concepts to display tags (top 4 by score)."""
    TAG_MAP = {
        "human–computer interaction": "HCI",
        "human computer interaction": "HCI",
        "computer vision": "Computer Vision",
        "machine learning": "Machine Learning",
        "deep learning": "Deep Learning",
        "artificial intelligence": "Machine Learning",
        "eye tracking": "Eye Tracking",
        "internet of things": "IoT",
        "image processing": "Image Processing",
        "pattern recognition": "Pattern Recognition",
        "natural language processing": "NLP",
        "information system": "Information System",
        "cybersecurity": "Cybersecurity",
        "mobile computing": "Mobile",
        "health informatics": "Healthcare",
        "digital health": "Digital Wellbeing",
        "education": "Education",
        "agriculture": "Agriculture",
    }
    tags = []
    sorted_concepts = sorted(concepts, key=lambda c: c.get("score", 0), reverse=True)
    for concept in sorted_concepts[:6]:
        name = concept.get("display_name", "").lower()
        for key, label in TAG_MAP.items():
            if key in name and label not in tags:
                tags.append(label)
                break
    return tags[:4] if tags else ["Research"]


def format_authors(authorships: list[dict]) -> str:
    """Format author list as 'Last, F; Last2, F2; ...' """
    names = []
    for a in authorships[:6]:
        display = a.get("author", {}).get("display_name", "")
        if display:
            parts = display.split()
            if len(parts) >= 2:
                names.append(f"{parts[-1]}, {parts[0][0]}")
            else:
                names.append(display)
    result = "; ".join(names)
    if len(authorships) > 6:
        result += "; et al."
    return result


def format_venue(work: dict) -> str:
    """Extract journal/conference name from primary_location."""
    loc = work.get("primary_location") or {}
    source = loc.get("source") or {}
    return source.get("display_name") or "Unpublished / Workshop"


def build_publication_entry(work: dict, idx: int) -> dict:
    """Convert an OpenAlex work into a Publication object."""
    doi = work.get("doi", "")
    if doi:
        doi = doi.replace("https://doi.org/", "")

    return {
        "id": f"pub-{idx + 1}",
        "title": work.get("title", "Untitled"),
        "authors": format_authors(work.get("authorships", [])),
        "venue": format_venue(work),
        "year": work.get("publication_year", 0),
        "citedByCount": work.get("cited_by_count", 0),
        "tags": build_tags(work.get("concepts", [])),
        "doi": doi or None,
        "openAlexId": work.get("id", "").split("/")[-1],
    }


def build_citation_chart(works: list[dict]) -> list[dict]:
    """
    Build a year-by-year citation chart.
    Uses cited_by_count as a running proxy grouped by publication year.
    """
    # Group papers by year and sum their cited_by_count
    year_citations: dict[int, int] = defaultdict(int)
    year_papers: dict[int, int] = defaultdict(int)

    for work in works:
        year = work.get("publication_year")
        if year and 2015 <= year <= datetime.now().year:
            year_citations[year] += work.get("cited_by_count", 0)
            year_papers[year] += 1

    # Build sorted list from earliest publication year to current year
    if not year_citations:
        return []

    start = min(year_citations.keys())
    end = datetime.now().year
    chart = []
    running_total = 0
    for year in range(start, end + 1):
        running_total += year_citations.get(year, 0)
        chart.append({
            "year": str(year),
            "citations": year_citations.get(year, 0),
            "papers": year_papers.get(year, 0),
        })
    return chart


def compute_stats(works: list[dict]) -> dict:
    """Compute h-index, total citations, and i10-index."""
    cite_counts = sorted(
        [w.get("cited_by_count", 0) for w in works],
        reverse=True
    )
    total_citations = sum(cite_counts)

    # h-index: largest h where h papers have >= h citations
    h_index = 0
    for i, c in enumerate(cite_counts):
        if c >= i + 1:
            h_index = i + 1
        else:
            break

    # i10-index: papers with >= 10 citations
    i10_index = sum(1 for c in cite_counts if c >= 10)

    return {
        "totalCitations": total_citations,
        "hIndex": h_index,
        "i10Index": i10_index,
        "totalPapers": len(works),
    }


def main():
    print("=" * 60)
    print("Academic Portfolio – Scholar Data Updater")
    print(f"Timestamp: {datetime.now(timezone.utc).isoformat()}")
    print("=" * 60)

    # 1. Find author
    author_id = find_author_id(AUTHOR_NAME)
    if not author_id:
        print("ERROR: Could not find author on OpenAlex. Aborting.")
        sys.exit(1)

    # 2. Fetch all works
    works = fetch_works(author_id)
    if not works:
        print("WARNING: No works found. Output file will have empty lists.")

    # 3. Build publication entries
    publications = [build_publication_entry(w, i) for i, w in enumerate(works)]

    # 4. Build citation chart
    citation_chart = build_citation_chart(works)

    # 5. Compute stats
    stats = compute_stats(works)

    # 6. Assemble output
    output = {
        "lastUpdated": datetime.now(timezone.utc).isoformat(),
        "authorId": author_id,
        "stats": stats,
        "citationChart": citation_chart,
        "publications": publications,
    }

    # 7. Write JSON
    os.makedirs(os.path.dirname(os.path.abspath(OUTPUT_FILE)), exist_ok=True)
    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        json.dump(output, f, indent=2, ensure_ascii=False)

    print("\n" + "=" * 60)
    print(f"✅  Done! Written to: {OUTPUT_FILE}")
    print(f"    Papers:          {stats['totalPapers']}")
    print(f"    Total Citations: {stats['totalCitations']}")
    print(f"    h-index:         {stats['hIndex']}")
    print(f"    i10-index:       {stats['i10Index']}")
    print("=" * 60)


if __name__ == "__main__":
    main()

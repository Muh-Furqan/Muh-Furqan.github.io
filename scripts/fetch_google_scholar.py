import requests
from bs4 import BeautifulSoup
import json
import os
import re
import sys
from datetime import datetime, timezone

if hasattr(sys.stdout, 'reconfigure'):
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass

GS_URL = "https://scholar.google.com/citations?user=0BpWFwMAAAAJ&hl=en&pagesize=100"
OUTPUT_FILE = os.path.join(os.path.dirname(__file__), "..", "public", "scholar_data.json")

def scrape_google_scholar():
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    }
    
    print(f"Fetching Google Scholar profile from: {GS_URL}")
    resp = requests.get(GS_URL, headers=headers, timeout=25)
    resp.raise_for_status()
    
    soup = BeautifulSoup(resp.text, 'html.parser')
    
    # 1. Parse Citation Stats Table
    stats = {
        "totalCitations": 0,
        "hIndex": 0,
        "i10Index": 0,
        "totalPapers": 0
    }
    
    stat_rows = soup.select("#gsc_rsb_st tbody tr")
    if stat_rows:
        try:
            stats["totalCitations"] = int(stat_rows[0].select("td")[1].text.strip() or 0)
            stats["hIndex"] = int(stat_rows[1].select("td")[1].text.strip() or 0)
            stats["i10Index"] = int(stat_rows[2].select("td")[1].text.strip() or 0)
        except Exception as e:
            print("Warning parsing stats:", e)

    # 2. Parse Yearly Citation Histogram
    citation_chart = []
    year_elements = soup.select(".gsc_g_t")
    bar_elements = soup.select(".gsc_g_a")
    
    # Map bar by z-index or proximity in style (right: Xpx)
    bar_by_z = {}
    for bar in bar_elements:
        style = bar.get("style", "")
        m_z = re.search(r'z-index:\s*(\d+)', style)
        count_span = bar.select_one(".gsc_g_al")
        count = int(count_span.text.strip()) if count_span and count_span.text.strip().isdigit() else 0
        if m_z:
            bar_by_z[int(m_z.group(1))] = count
        else:
            # Fallback by parsing pixel position
            m_r = re.search(r'right:\s*(\d+)px', style)
            if m_r:
                bar_by_z[m_r.group(1)] = count

    # Iterate over years (from oldest to newest)
    num_years = len(year_elements)
    for idx, y_el in enumerate(year_elements):
        year_str = y_el.text.strip()
        # In Google Scholar's RTL layout, z-index counts down from num_years down to 1
        z_idx = num_years - idx
        cites = bar_by_z.get(z_idx, 0)
        citation_chart.append({
            "year": year_str,
            "citations": cites,
            "papers": 0
        })
    
    # 3. Parse Publications
    # Load existing data to preserve DOIs, PDFs, BibTeX and full author strings
    existing_pubs_map = {}
    existing_chart = []
    if os.path.exists(OUTPUT_FILE):
        try:
            with open(OUTPUT_FILE, "r", encoding="utf-8") as f:
                old_data = json.load(f)
                for p in old_data.get("publications", []):
                    clean_t = re.sub(r'[^\w\s]', '', p.get("title", "").lower()).strip()
                    existing_pubs_map[clean_t] = p
                existing_chart = old_data.get("citationChart", [])
        except Exception:
            pass

    publications = []
    rows = soup.select(".gsc_a_tr")
    print(f"Found {len(rows)} publications on Google Scholar table.")
    
    seen_clean_titles = set()
    for idx, row in enumerate(rows):
        title_tag = row.select_one(".gsc_a_at")
        title = title_tag.text.strip() if title_tag else "Untitled"
        clean_t = re.sub(r'[^\w\s]', '', title.lower()).strip()
        seen_clean_titles.add(clean_t)
        
        meta_divs = row.select(".gs_gray")
        authors = meta_divs[0].text.strip() if len(meta_divs) > 0 else "Rasyid, MF"
        venue_text = meta_divs[1].text.strip() if len(meta_divs) > 1 else ""
        
        # Clean venue from year at the end if present
        venue = re.sub(r',\s*\d{4}$', '', venue_text).strip() or "Academic Publication"
        
        cite_tag = row.select_one(".gsc_a_ac")
        cite_count_str = cite_tag.text.strip() if cite_tag else "0"
        cited_by_count = int(cite_count_str) if cite_count_str.isdigit() else 0
        
        year_tag = row.select_one(".gsc_a_y")
        year_str = year_tag.text.strip() if year_tag else ""
        year = int(year_str) if year_str.isdigit() else 0
        
        # Tags heuristic
        tags = []
        lower_t = (title + " " + venue).lower()
        if "eye" in lower_t or "blink" in lower_t:
            tags.append("Eye Tracking")
        if "hci" in lower_t or "interaction" in lower_t or "wellbeing" in lower_t:
            tags.append("HCI")
        if "vision" in lower_t or "detection" in lower_t or "image" in lower_t or "camera" in lower_t:
            tags.append("Computer Vision")
        if "machine learning" in lower_t or "learning" in lower_t or "svm" in lower_t or "neural" in lower_t or "ai" in lower_t:
            tags.append("Machine Learning")
        if not tags:
            tags = ["Research", "Information Technology"]

        scholar_link = f"https://scholar.google.com{title_tag['href']}" if title_tag and title_tag.has_attr('href') else None

        # Merge with existing rich metadata if available
        if clean_t in existing_pubs_map:
            merged_pub = dict(existing_pubs_map[clean_t])
            merged_pub["citedByCount"] = cited_by_count
            if not merged_pub.get("scholarLink") and scholar_link:
                merged_pub["scholarLink"] = scholar_link
            publications.append(merged_pub)
        else:
            publications.append({
                "id": f"pub-{idx + 1}",
                "title": title,
                "authors": authors,
                "venue": venue,
                "year": year,
                "citedByCount": cited_by_count,
                "tags": tags[:3],
                "doi": None,
                "scholarLink": scholar_link
            })

    # Include any existing publications that might not yet appear on Google Scholar profile
    for clean_t, old_pub in existing_pubs_map.items():
        if clean_t not in seen_clean_titles:
            publications.append(old_pub)
    
    # Count papers per year
    year_paper_counts = {}
    for p in publications:
        y = str(p.get("year", ""))
        if y:
            year_paper_counts[y] = year_paper_counts.get(y, 0) + 1
    for item in citation_chart:
        item["papers"] = year_paper_counts.get(item["year"], 0)

    stats["totalPapers"] = len(publications)
    
    output = {
        "lastUpdated": datetime.now(timezone.utc).isoformat(),
        "scholarUser": "0BpWFwMAAAAJ",
        "stats": stats,
        "citationChart": citation_chart if citation_chart else existing_chart,
        "publications": publications
    }
    
    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        json.dump(output, f, indent=2, ensure_ascii=False)
        
    dist_file = os.path.join(os.path.dirname(__file__), "..", "dist", "scholar_data.json")
    if os.path.exists(os.path.dirname(dist_file)):
        with open(dist_file, "w", encoding="utf-8") as f:
            json.dump(output, f, indent=2, ensure_ascii=False)
        
    print(f"Successfully scraped and updated {len(publications)} publications from Google Scholar!")
    print(f"Stats: Total Citations={stats['totalCitations']}, h-index={stats['hIndex']}, i10-index={stats['i10Index']}, Total Papers={stats['totalPapers']}")

if __name__ == "__main__":
    scrape_google_scholar()

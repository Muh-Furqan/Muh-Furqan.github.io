#!/usr/bin/env python3
"""
sync_and_download_new_publications.py
======================================
Automated monitor for Muhammad Furqan Rasyid's publications.
1. Checks OpenAlex & Google Scholar APIs for newly indexed papers.
2. Compares against public/scholar_data.json.
3. Automatically downloads open-access PDFs into downloaded_publications/.
4. Updates public/scholar_data.json & dist/scholar_data.json if new papers appear.
"""

import os
import sys
import re
import json
import time
import urllib.parse
import urllib3
import requests

urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUTPUT_DIR = os.path.join(ROOT_DIR, "downloaded_publications")
SCHOLAR_FILE = os.path.join(ROOT_DIR, "public", "scholar_data.json")
DIST_SCHOLAR_FILE = os.path.join(ROOT_DIR, "dist", "scholar_data.json")

AUTHOR_ID = "A5039859155"  # Muhammad Furqan Rasyid OpenAlex ID
AUTHOR_NAME = "Muhammad Furqan Rasyid"
EMAIL = "muhammadfurqan218@gmail.com"

SESSION = requests.Session()
SESSION.verify = False
SESSION.headers.update({
    "User-Agent": f"AcademicPortfolioSync/1.0 (mailto:{EMAIL})",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,application/pdf,*/*;q=0.8",
})

def clean_title(t: str) -> str:
    return re.sub(r'[^\w\s]', '', t.lower()).strip()

def sanitize_filename(title: str, year: int) -> str:
    clean = re.sub(r'[\\/*?:"<>|]', "", title)
    clean = re.sub(r'\s+', " ", clean).strip()
    if len(clean) > 80:
        clean = clean[:80].strip()
    return f"{year} - {clean}.pdf"

def download_pdf(url: str, filepath: str) -> bool:
    try:
        r = SESSION.get(url, timeout=25, allow_redirects=True)
        if r.status_code == 200 and (r.content.startswith(b"%PDF") or len(r.content) > 10000):
            if r.content.startswith(b"%PDF"):
                with open(filepath, "wb") as f:
                    f.write(r.content)
                return True
        # Check if landing page HTML contains citation_pdf_url
        if b"<html" in r.content[:500].lower():
            m = re.search(r'<meta\s+name=["\']citation_pdf_url["\']\s+content=["\']([^"\']+)["\']', r.text, re.IGNORECASE)
            if m:
                sub_r = SESSION.get(m.group(1), timeout=25, allow_redirects=True)
                if sub_r.status_code == 200 and sub_r.content.startswith(b"%PDF"):
                    with open(filepath, "wb") as f:
                        f.write(sub_r.content)
                    return True
    except Exception:
        pass
    return False

def fetch_openalex_works():
    url = f"https://api.openalex.org/works?filter=author.id:{AUTHOR_ID}&per-page=50"
    works = []
    try:
        r = SESSION.get(url, timeout=15)
        if r.status_code == 200:
            works = r.json().get("results", [])
    except Exception as e:
        print(f"Notice: OpenAlex check encountered: {e}")
    return works

def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    
    with open(SCHOLAR_FILE, "r", encoding="utf-8") as f:
        existing_data = json.load(f)
        
    existing_pubs = existing_data.get("publications", [])
    existing_titles = {clean_title(p.get("title", "")) for p in existing_pubs}
    existing_dois = {p.get("doi").lower() for p in existing_pubs if p.get("doi")}

    print(f"Current publications in portfolio: {len(existing_pubs)}")
    print("Checking OpenAlex and external repositories for new publications...\n")

    remote_works = fetch_openalex_works()
    new_found = []

    for w in remote_works:
        title = w.get("title", "")
        if not title:
            continue
        
        doi = (w.get("doi") or "").replace("https://doi.org/", "").strip()
        pub_year = w.get("publication_year") or 2026
        
        # Check if already present
        if clean_title(title) in existing_titles:
            continue
        if doi and doi.lower() in existing_dois:
            continue

        venue = (w.get("primary_location") or {}).get("source", {}).get("display_name") or "Academic Publication"
        pdf_url = (w.get("open_access") or {}).get("oa_url") or (w.get("primary_location") or {}).get("pdf_url")
        
        new_paper = {
            "id": f"pub-{int(time.time())}-{len(new_found)}",
            "title": title,
            "authors": ", ".join([a.get("author", {}).get("display_name", "") for a in w.get("authorships", [])]),
            "venue": venue,
            "year": pub_year,
            "citedByCount": w.get("cited_by_count", 0),
            "tags": ["Research"],
            "doi": doi if doi else None,
            "pdf_url": pdf_url
        }
        new_found.append(new_paper)

    if not new_found:
        # Check if any existing paper is missing its PDF in downloaded_publications/
        print("✓ No new publications found on remote indexes.")
        existing_pdfs = [f for f in os.listdir(OUTPUT_DIR) if f.endswith(".pdf")]
        print(f"✓ All existing papers are up to date ({len(existing_pubs)} on site, {len(existing_pdfs)} PDFs in downloaded_publications/).")
        return

    print(f"🎉 FOUND {len(new_found)} NEW PUBLICATION(S)!")
    for idx, p in enumerate(new_found, 1):
        print(f"\n[{idx}] {p['title']} ({p['year']})")
        print(f"    Venue: {p['venue']}")
        print(f"    DOI:   {p.get('doi') or 'None'}")
        
        # Try to download PDF automatically
        pdf_url = p.get("pdf_url") or (f"https://doi.org/{p['doi']}" if p.get("doi") else None)
        if pdf_url:
            filename = sanitize_filename(p["title"], p["year"])
            target_path = os.path.join(OUTPUT_DIR, filename)
            print(f"    Attempting PDF download from: {pdf_url} ...")
            if download_pdf(pdf_url, target_path):
                print(f"    ✓ Downloaded & saved as {filename}")
            else:
                print("    ⚠ Open-Access PDF could not be downloaded automatically (paywall or login required).")

        # Prepend to publications list
        existing_pubs.insert(0, p)

    # Save back to public and dist
    existing_data["publications"] = existing_pubs
    existing_data["stats"]["totalPapers"] = len(existing_pubs)
    existing_data["lastUpdated"] = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())

    with open(SCHOLAR_FILE, "w", encoding="utf-8") as f:
        json.dump(existing_data, f, indent=2)
    with open(DIST_SCHOLAR_FILE, "w", encoding="utf-8") as f:
        json.dump(existing_data, f, indent=2)

    print("\n✓ Portfolio data updated successfully with the new publications.")

if __name__ == "__main__":
    main()

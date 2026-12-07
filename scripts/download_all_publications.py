#!/usr/bin/env python3
"""
download_all_publications.py
============================
Comprehensive downloader for Muhammad Furqan Rasyid's publications.
Crawls DOIs, OJS systems, and academic Open Access repositories.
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

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "..", "downloaded_publications")
SCHOLAR_FILE = os.path.join(os.path.dirname(__file__), "..", "public", "scholar_data.json")

SESSION = requests.Session()
SESSION.verify = False
SESSION.headers.update({
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,application/pdf,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9,id;q=0.8",
    "DNT": "1"
})

DOI_MAP = {
    "Context-Aware Adaptive Blink Monitoring and Feedback for Supporting Healthy Blinking During Screen Use": "10.18494/SAM6137",
    "Context-Aware Adaptive Feedback for Maintaining Healthy Blink Rates During Screen Use": "10.23919/ICMU65253.2025.11219118",
    "Comparison of SVM and Gradient Boosting with PCA for Website Phising Detection": "10.52436/1.jutif.2025.6.2.4344",
    "Comparison of SVM and Gradient Boosting with PCA for Website Phishing Detection": "10.52436/1.jutif.2025.6.2.4344",
    "Horticulture Smart Farming For Enhanced Efficiency In Industry 4.0 Performance": "10.52436/1.jutif.2024.5.5.2728",
    "Leaf Disease Detection in Tomato Plants using Xception Model in Convolutional Neural Network Method": "10.52436/1.jutif.2024.5.2.1926",
    "Leaf Disease Detection In Tomato Plants Using Xception Model In Convolutional Neural Network Method": "10.52436/1.jutif.2024.5.2.1926",
    "A machine learning approach to eye blink detection in low-light videos": "10.52436/1.jutif.2023.4.3.1024",
    "A Machine Learning Approach to Eye Blink Detection in Low-Light Videos": "10.52436/1.jutif.2023.4.3.1024",
    "Car Driver Drowsiness Detection System Based on Eye Ratio Analysis Using Computer Vision": "10.53842/juki.v5i2.269",
    "Sistem deteksi kantuk pengemudi mobil berdasarkan analisis rasio mata menggunakan computer vision": "10.53842/juki.v5i2.269",
    "Design and Implementation of A Real-Time Air Pollution Monitoring System Based on Android at SMKS Darul Ulum Layoa Bantaeng": "10.57152/malcom.v3i2.894",
    "Desain dan Implementasi Sistem Pemantauan Polusi Udara Berbasis Android Real-Time di SMKS Darul Ulum Layoa Bantaeng: Design and Implementation of A Real-Time Air Pollution": "10.57152/malcom.v3i2.894",
    "Desain dan Implementasi Sistem Pemantauan Polusi Udara Berbasis Android Real-Time di SMKS Darul Ulum Layoa Bantaeng: Design and Implementation of A Real-Time Air Pollution …": "10.57152/malcom.v3i2.894",
    "Improving the Quality of Instruction for Database Subject Teachers in Preparation for the Vocational Competency Examination (UKK) at SMKS Mutiara Ilmu Makassar": "10.59110/rcsd.191",
    "Peningkatan Mutu Pembelajaran Guru Bidang Studi Basis Data dalam Menghadapi Ujian Kompetensi Keahlian (UKK) SMKS Mutiara Ilmu Makassar": "10.59110/rcsd.191",
    "Introduction Internet of Things Design for Students in SMKS Darul Ulum Layoa Bantaeng": "10.29313/ethos.v11i2.11344",
    "Introduction Internet of Things Design for Students in SMKs Darul Ulum Layoa Bantaeng": "10.29313/ethos.v11i2.11344",
    "Eye Detection in Smartphone Video Using Mediapipe Python": "10.31328/jointecs.v8i2.4562",
    "Deteksi mata di video smartphone menggunakan Mediapipe Python.": "10.31328/jointecs.v8i2.4562",
    "Implementation of QR Code Technology in an Android-based Parking Information System": "10.36774/jusiti.v12i1.1284",
    "Penerapan Teknologi QR Code Pada Sistem Informasi Parkir Berbasis Android": "10.36774/jusiti.v12i1.1284",
    "Python Model Predicts Covid-19 Cases since Omicron in Indonesia": "10.24014/coreit.v9i1.18908",
    "Python Model Predicts Covid-19 Cases Since Omicron in Indonesia": "10.24014/coreit.v9i1.18908",
    "Utilization of Telegram application As an Information Media Face Mask Detection Result": "10.32520/stmsi.v12i1.2264",
    "Utilization of Telegram Application as an Information Media for Face Mask Detection Result": "10.32520/stmsi.v12i1.2264",
    "Calculating the Accuracy of a Mask Detection System Based on the Subject's Head Orientation": "10.22303/csrid.14.3.2022.203-214",
    "Menghitung Akurasi Sistem Deteksi Masker Berdasarkan Arah Pandangan Kepala Objek": "10.22303/csrid.14.3.2022.203-214",
    "Comparison of LBPH, Fisherface, and PCA for Facial Expression Recognition of Kindergarten Student": "10.35870/ijecs.v2i1.625",
    "Comparison Of LBPH, Fisherface, and PCA For Facial Expression Recognition of Kindergarten Student": "10.35870/ijecs.v2i1.625",
    "Early Detection of Health Kindergarten Student at School Using Image Processing Technology": "10.4108/eai.2-5-2019.2284609"
}

DIRECT_URLS = {
    "Penerapan Teknologi QR Code Pada Sistem Informasi Parkir Berbasis Android": "https://ejurnal.undipa.ac.id/index.php/jusiti/article/download/1284/972",
    "Sistem Perhitungan Jumlah Kendaraan Berbasis Computer Vision": "https://ejurnal.undipa.ac.id/index.php/sisiti/article/download/950/695",
    "Deteksi Tingkat Kematangan Buah Apel Menggunakan Segmentasi Ruang Warna HSV": "https://ejurnal.undipa.ac.id/index.php/sisiti/article/download/1163/880",
    "Prosiding; Deteksi Tingkat Kematangan Buah Apel Menggunakan Segmentasi Ruang Warna HSV": "https://ejurnal.undipa.ac.id/index.php/sisiti/article/download/1163/880",
    "Sistem Informasi Penyewaan Mobil Berbasis Web Pada CV Relis Jaya Rajasa": "https://ejurnal.undipa.ac.id/index.php/sisiti/article/download/1162/879",
    "Prosiding; Sistem Informasi Penyewaan Mobil Berbasis Web Pada CV Relis Jaya Rajasa": "https://ejurnal.undipa.ac.id/index.php/sisiti/article/download/1162/879",
    "Pelatihan teknologi informasi pada kantor kelurahan Barrang Caddi Kepulauan Sangkarrang": "https://e-journal.hamzanwadi.ac.id/index.php/ab/article/download/15906/3584",
    "Aplikasi Pengolahan Citra: Kombinasi Edge Detection dan LBPH (Local Binary Pattern Histogram) Untuk Pengenalan Daun Herbal": "http://e-journal.unipma.ac.id/index.php/doubleclick/article/download/12446/4995",
    "Design and Implementation of A Real-Time Air Pollution Monitoring System Based on Android at SMKS Darul Ulum Layoa Bantaeng": "https://journal.irpi.or.id/index.php/malcom/article/download/894/420"
}

def clean_filename(title: str, year: int) -> str:
    clean = re.sub(r'[\\/*?:"<>|]', "", title)
    clean = re.sub(r'\s+', " ", clean).strip()
    if len(clean) > 80:
        clean = clean[:80].strip()
    return f"{year} - {clean}.pdf"

def save_pdf(content: bytes, filepath: str) -> bool:
    if content.startswith(b"%PDF") and len(content) > 10000:
        with open(filepath, "wb") as f:
            f.write(content)
        return True
    return False

def crawl_and_download(url: str, filepath: str, visited=None) -> bool:
    if visited is None:
        visited = set()
    if not url or url in visited or len(visited) > 8:
        return False
    visited.add(url)

    try:
        r = SESSION.get(url, timeout=20, allow_redirects=True)
        if r.status_code != 200:
            return False

        if save_pdf(r.content, filepath):
            return True

        # If it's HTML, search for PDF links
        content_type = r.headers.get("Content-Type", "").lower()
        if "html" in content_type or b"<html" in r.content[:500].lower():
            text = r.text
            
            # Find iframe src (OJS pdf viewer)
            for m in re.finditer(r'<iframe[^>]+src=["\']([^"\']+)["\']', text, re.IGNORECASE):
                sub_url = urllib.parse.urljoin(r.url, m.group(1))
                if crawl_and_download(sub_url, filepath, visited):
                    return True

            # Find all links to pdf / download / view
            links = []
            for m in re.finditer(r'href=["\']([^"\']+)["\']', text, re.IGNORECASE):
                href = m.group(1)
                if any(k in href.lower() for k in ["/article/download/", "/article/view/", "download", ".pdf", "galley"]):
                    links.append(urllib.parse.urljoin(r.url, href))

            # Prioritize direct download links
            download_links = [l for l in links if "/download/" in l or l.endswith(".pdf")]
            view_links = [l for l in links if "/view/" in l and l not in download_links]

            # Try converting view links to download links (OJS pattern)
            converted_links = [re.sub(r'/article/view/', '/article/download/', l) for l in view_links]

            for link in download_links + converted_links + view_links:
                if link not in visited:
                    if crawl_and_download(link, filepath, visited):
                        return True
    except Exception:
        pass
    return False

def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    with open(SCHOLAR_FILE, "r", encoding="utf-8") as f:
        data = json.load(f)
    publications = data.get("publications", [])

    print(f"Total publications to inspect: {len(publications)}\n")
    downloaded = 0
    results = []

    for idx, pub in enumerate(publications, 1):
        title = pub.get("title", "").strip()
        year = pub.get("year", 2023) or 2023
        doi = pub.get("doi") or DOI_MAP.get(title) or ""
        
        filename = clean_filename(title, year)
        filepath = os.path.join(OUTPUT_DIR, filename)

        print(f"[{idx}/{len(publications)}] {title} ({year})")

        # Check existing valid file
        if os.path.exists(filepath) and os.path.getsize(filepath) > 10000:
            print(f"    ✓ Exists on disk ({os.path.getsize(filepath) // 1024} KB)")
            downloaded += 1
            results.append({"title": title, "year": year, "status": "Downloaded", "file": filename, "doi": doi})
            continue

        success = False

        # 1. Direct URL if known
        if title in DIRECT_URLS:
            url = DIRECT_URLS[title]
            print(f"    Checking direct URL: {url} ...")
            if crawl_and_download(url, filepath):
                success = True

        # 2. DOI URL
        if not success and doi:
            doi_url = f"https://doi.org/{doi}"
            print(f"    Checking DOI: {doi_url} ...")
            if crawl_and_download(doi_url, filepath):
                success = True

        # 3. OpenAlex search
        if not success:
            try:
                oa_search = f"https://api.openalex.org/works?filter=title.search:{urllib.parse.quote(title[:50])}"
                r = SESSION.get(oa_search, timeout=10)
                if r.status_code == 200:
                    hits = r.json().get("results", [])
                    if hits:
                        work = hits[0]
                        oa_url = work.get("open_access", {}).get("oa_url")
                        prim_url = work.get("primary_location", {}).get("pdf_url")
                        for u in [oa_url, prim_url]:
                            if u and crawl_and_download(u, filepath):
                                success = True
                                break
            except Exception:
                pass

        if success and os.path.exists(filepath) and os.path.getsize(filepath) > 10000:
            print(f"    ✓ SUCCESS! Saved ({os.path.getsize(filepath) // 1024} KB)")
            downloaded += 1
            results.append({"title": title, "year": year, "status": "Downloaded", "file": filename, "doi": doi})
        else:
            print("    ✗ Paywalled / Institutional access needed (or closed link)")
            results.append({"title": title, "year": year, "status": "Paywalled / Institutional Login Needed", "file": None, "doi": doi})

        time.sleep(0.3)

    print("\n" + "="*50)
    print(f"DOWNLOAD COMPLETED: {downloaded}/{len(publications)} publications saved in:")
    print(f"{OUTPUT_DIR}")
    print("="*50)

    with open(os.path.join(OUTPUT_DIR, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump({"total": len(publications), "downloaded": downloaded, "papers": results}, f, indent=2)

if __name__ == "__main__":
    main()

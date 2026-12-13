# Film Script Lab (`scriptlab.cloud`)

**An open-source experiment built with Google Antigravity — turn any YouTube video into a verbatim shooting screenplay.**

Created by filmmaker **[Zhan Petrov](https://zhanpetrov.github.io/)** after making *HOW I SEE* (2025) and building the workshop-to-screenplay workbench pioneered on *Precipice*, **Film Script Lab** lets directors, documentary editors, biopic screenwriters, and investigative journalists cut and write from **any public or unlisted YouTube video** or transcript file—free and open source in the browser.

- **Production Domain:** [https://scriptlab.cloud](https://scriptlab.cloud)
- **GitHub Pages Mirror:** [https://zhanpetrov.github.io/scriptlab/](https://zhanpetrov.github.io/scriptlab/)
- **Open Studio Workbench:** [`/app.html`](https://scriptlab.cloud/app.html)
- **Source Repository:** [https://github.com/zhanpetrov/scriptlab](https://github.com/zhanpetrov/scriptlab)

---

## Core Architecture

1. **Universal Transcript & YouTube Ingestion (`scripts/ingest_youtube.py` + Browser Import)**
   - Paste any `youtube.com/watch?v=...`, `youtu.be/...`, Shorts, livestream, or unlisted video URL.
   - Extracts metadata, caption tracks, and natural spoken sentence beats, computing permanent **`SRC-` SHA-1 provenance IDs**:
     ```text
     "SRC-" + sha1("{youtubeId}|{seconds}|{speaker}|{normalized_text}")[:10]
     ```
   - Supports `.srt`, `.vtt`, Whisper `.json`, and plain timestamped transcript import right inside the browser Studio modal—plus a local Python companion (`python3 scripts/ingest_youtube.py --serve` on `127.0.0.1:8788`) for raw camera uploads and Apple Silicon `mlx-whisper` workflows.

2. **Four Unmistakable Dialogue Modes**
   - **`ORIGINAL` (Solid Forest Green):** Read-only verbatim spoken words locked to a permanent `SRC-` ID and YouTube timestamp. Editorial `[brackets]` appear grey/italic on screen and strip automatically in Fountain & PDF printouts.
   - **`ADAPTED` (Dashed Amber):** Editable screenplay rhythm while keeping the verbatim quote permanently attached underneath with 1-click **Restore Original**.
   - **`AI SUGGESTION` (Dotted Purple):** Quarantined dramatic bridges—never confused with a real person’s words.
   - **`WRITTEN` (Double Slate):** Pure screenwriter dialogue with no video source.

3. **Production & Legal Clearance Exports**
   - **Fountain (`.fountain` · `⌘E`)** for Final Draft, Highland, and Fade In.
   - **US Letter Courier Prime PDF (`12pt`, `1.5in` left margin)** via native `@media print`.
   - **E&O Source Provenance CSV** linking every sourced line to its exact `https://youtu.be/...?t=Ns` timestamp.
   - **Portable `.scriptlab.json` Project Bundles** (backward-compatible with `precipice.scriptlab`).

---

## Run Locally

```bash
# Serve the static site + optional local YouTube companion bridge
python3 -m http.server 8000
python3 scripts/ingest_youtube.py --serve
```

---

## Security Guarantee

Zero secret keys (`sk_live_...`, `whsec_...`, Porkbun `pk1_...`/`sk1_...`, or `SCRIPTLAB_ADMIN_KEY`) are ever stored in this repository.

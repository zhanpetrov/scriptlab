// ============================================================================
// FILM SCRIPT LAB (scriptlab.cloud) — Central Configuration
// Open-Source Experiment Built with Google Antigravity · Created by Zhan Petrov
// ============================================================================
// Single source of truth for:
// 1. Custom Domain (`scriptlab.cloud` via GitHub Pages)
// 2. Open-Source Browser Workbench (`app.html`) & Local Companion Bridge
// 3. Edge API (`scriptlab-api` Cloudflare Worker for optional caption ingest)
// 4. PostHog Analytics (`phc_...` public project ingestion token)
//
// SECURITY RULE: NEVER place secret keys (`sk_live_...`, `rk_live_...`,
// `whsec_...`, Porkbun `pk1_...`/`sk1_...`, or `SCRIPTLAB_ADMIN_KEY`) here.
// ============================================================================

window.SCRIPTLAB_CONFIG = {
  BRAND: "Antigravity Experiment",
  PRODUCT_NAME: "Film Script Lab",
  FULL_TITLE: "Film Script Lab — Open-Source Experiment",
  SITE_URL: "https://scriptlab.cloud",
  GITHUB_REPO: "https://github.com/zhanpetrov/scriptlab",
  OPEN_SOURCE_MODE: true,

  // Live Cloudflare Worker API (optional YouTube caption helper)
  WORKER_URL: "https://scriptlab-api.zhanpetrov8.workers.dev",

  // PostHog Analytics (US Cloud)
  POSTHOG_KEY: "phc_uJr3VL227dqniV4s4QLjuRvL65oqhhF4TKocPeHgTTPb",
  POSTHOG_HOST: "https://us.i.posthog.com",

  CONTACT_EMAIL: "zhanpetrov8@gmail.com",
  STUDIO_CREDITS: "Open-Source Experiment Built with Google Antigravity · Created by Zhan Petrov",
};

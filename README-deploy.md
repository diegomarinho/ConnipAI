# Connip Landing - Deploy Guide

## 1) Environment configuration

The landing reads two runtime globals from `index.html`:

- `window.CONNIP_LEAD_ENDPOINT`
- `window.CONNIP_CALENDAR_URL`

Current defaults:

```html
<script>
  window.CONNIP_LEAD_ENDPOINT = "https://api.connip.ai/v1/leads";
  window.CONNIP_CALENDAR_URL = "https://cal.com/connip/demo";
</script>
```

### Recommended values per environment

- `dev`
  - `CONNIP_LEAD_ENDPOINT=https://api-dev.connip.ai/v1/leads`
  - `CONNIP_CALENDAR_URL=https://cal.com/connip/dev-demo`
- `staging`
  - `CONNIP_LEAD_ENDPOINT=https://api-staging.connip.ai/v1/leads`
  - `CONNIP_CALENDAR_URL=https://cal.com/connip/staging-demo`
- `prod`
  - `CONNIP_LEAD_ENDPOINT=https://api.connip.ai/v1/leads`
  - `CONNIP_CALENDAR_URL=https://cal.com/connip/demo`

### Query-string override (for quick tests)

- `?leadEndpoint=https://...`
- `?calendarUrl=https://...`

Example:

```text
https://connip.ai/?leadEndpoint=https://api-staging.connip.ai/v1/leads&calendarUrl=https://cal.com/connip/staging-demo
```

## 2) Deploy checklist

- Confirm `index.html`, `styles.css`, `script.js` are updated
- Confirm localized routes exist:
  - `/en/`
  - `/es/`
  - `/pt-br/`
- Confirm canonical + hreflang tags in `index.html`
- Confirm cookie consent behavior and analytics gating
- Confirm lead endpoint responds to `POST` from landing domain (CORS)
- Confirm calendar embed URL is reachable
- Confirm Lighthouse CI config is present:
  - `.github/workflows/performance-budget.yml`
  - `lighthouserc.json`
- Confirm cache/security headers config (`netlify.toml`)

## 3) One-command post-deploy smoke test

Replace `BASE_URL` with your deployed domain.

```bash
BASE_URL="https://connip.ai"; for u in "/" "/?lang=es" "/?lang=pt-BR" "/?segment=cto" "/?ab=value" "/?lite=1" "/en/" "/es/" "/pt-br/"; do code=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL$u"); echo "$u -> $code"; done
```

Expected: all routes return `200`.

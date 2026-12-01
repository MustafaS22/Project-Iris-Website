#!/usr/bin/env bash
# One-time deploy of the Iris website to your own Cloudflare account.
# Run in your own terminal from the site folder. The API token is read silently and never printed.
# Safe to re-run: existing D1/R2 resources are reused.
set -euo pipefail
cd "$(dirname "$0")/.."

if [ -z "${CLOUDFLARE_API_TOKEN:-}" ]; then
  read -r -s -p "Cloudflare API token (hidden): " CLOUDFLARE_API_TOKEN; echo
  export CLOUDFLARE_API_TOKEN
fi
CFG=wrangler.deploy.jsonc
W="npx wrangler"

echo "== Account"; $W whoami 2>&1 | grep -E "Account Name|logged in|token" | sed -E 's/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+/<email>/g' || true

echo "== Build"
[ -f .openai/hosting.json ] || cp .openai/hosting.example.json .openai/hosting.json
npm ci --no-audit --no-fund >/dev/null
npm run build >/dev/null
echo "built"

echo "== D1"
if ! $W d1 list --json 2>/dev/null | grep -q '"iris-website"'; then $W d1 create iris-website >/dev/null; fi
DB_ID=$($W d1 list --json | node -e 'const l=JSON.parse(require("fs").readFileSync(0,"utf8"));const d=l.find(x=>x.name==="iris-website");process.stdout.write(d?d.uuid:"")')
[ -n "$DB_ID" ] || { echo "Could not find the D1 database id"; exit 1; }
sed -i.bak "s/REPLACE_AFTER_D1_CREATE/$DB_ID/" $CFG && rm -f $CFG.bak
echo "database id set"

echo "== R2"
$W r2 bucket create iris-installers >/dev/null 2>&1 || echo "bucket already exists"

echo "== Migrations"
$W d1 migrations apply iris-website --remote --config $CFG

echo "== Session secret"
openssl rand -hex 32 | $W secret put SESSION_SECRET --config $CFG >/dev/null && echo "SESSION_SECRET set"

echo "== Deploy"
$W deploy --config $CFG 2>&1 | grep -E "https://|Deployed|Current Version" || true
echo "Done. Copy the https://...workers.dev address above and send it back."

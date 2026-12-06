#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

echo "=== Theravada.ru Redesign Harness Init ==="
echo "Repo root: $ROOT_DIR"

for cmd in node pnpm git; do
  if ! command -v "$cmd" >/dev/null 2>&1; then
    echo "[FAIL] Required tool missing: $cmd" >&2
    exit 1
  fi
  echo "[OK] $cmd: $($cmd --version | head -n 1)"
done

REQUIRED_FILES=(
  "AGENTS.md"
  "PRODUCT.md"
  "progress.md"
  "feature_list.json"
  "docs/specs/2026-12-07_theravada-redesign.md"
  "docs/harness/clean-state-checklist.md"
  "docs/harness/session-handoff.md"
  "docs/harness/evaluator-rubric.md"
  "docs/deployment-and-handover.md"
  "docs/owner-pitch.md"
)

for f in "${REQUIRED_FILES[@]}"; do
  if [[ ! -f "$f" ]]; then
    echo "[FAIL] Missing required harness file: $f" >&2
    exit 1
  fi
done
echo "[OK] All ${#REQUIRED_FILES[@]} harness & planning files present."

node -e '
const fs = require("fs");
const data = JSON.parse(fs.readFileSync("feature_list.json", "utf8"));
const allowed = new Set(["not_started", "in_progress", "blocked", "passing"]);
const ids = new Set();
const inProgress = [];
let passing = 0;
let nextPending = null;
const sorted = [...data.features].sort((a, b) => a.priority - b.priority);
for (const f of sorted) {
  if (!f.id || !f.title || !Array.isArray(f.verification) || f.verification.length === 0) {
    throw new Error(`Invalid feature entry: ${JSON.stringify(f)}`);
  }
  if (ids.has(f.id)) throw new Error(`Duplicate id: ${f.id}`);
  ids.add(f.id);
  if (!allowed.has(f.status)) throw new Error(`Invalid status on ${f.id}: ${f.status}`);
  if (f.status === "in_progress") inProgress.push(f.id);
  if (f.status === "passing") passing++;
  if (!nextPending && f.status !== "passing") nextPending = f;
}
if (inProgress.length > 1) throw new Error(`Multiple in_progress: ${inProgress.join(", ")}`);
console.log(`[OK] feature_list.json valid: ${passing}/${sorted.length} passing, in_progress=[${inProgress.join(",") || "none"}]`);
if (nextPending) console.log(`[INFO] Next priority feature: ${nextPending.id} (${nextPending.title})`);
'

if [[ -f "package.json" ]]; then
  if [[ -f "pnpm-lock.yaml" ]]; then
    pnpm install --frozen-lockfile
  else
    pnpm install
  fi
  pnpm astro check
  pnpm build
  echo "[OK] Base verification passed (astro check + build)."
  echo "Start dev server with: pnpm dev"
  if [[ "${RUN_START_COMMAND:-0}" == "1" ]]; then
    exec pnpm dev
  fi
else
  echo "[INFO] Scaffold pending (F-01): package.json not created yet."
fi

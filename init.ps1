[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

Write-Output "=== Theravada.ru Redesign Harness Init ==="
Write-Output "Repo root: $root"

# 1. Check required toolchain
$tools = @(
  @{ Name = 'node'; Cmd = { node -v } },
  @{ Name = 'pnpm'; Cmd = { pnpm -v } },
  @{ Name = 'git'; Cmd = { git --version } }
)
foreach ($t in $tools) {
  try {
    $ver = & $t.Cmd
    Write-Output "[OK] $($t.Name): $ver"
  } catch {
    Write-Error "[FAIL] Required tool missing or broken: $($t.Name)"
    exit 1
  }
}

# 2. Check required harness & documentation files
$requiredFiles = @(
  'AGENTS.md',
  'PRODUCT.md',
  'progress.md',
  'feature_list.json',
  'docs/specs/2026-12-07_theravada-redesign.md',
  'docs/harness/clean-state-checklist.md',
  'docs/harness/session-handoff.md',
  'docs/harness/evaluator-rubric.md',
  'docs/deployment-and-handover.md',
  'docs/owner-pitch.md'
)
$missing = @()
foreach ($f in $requiredFiles) {
  if (-not (Test-Path (Join-Path $root $f))) {
    $missing += $f
  }
}
if ($missing.Count -gt 0) {
  Write-Error "[FAIL] Missing required harness files: $($missing -join ', ')"
  exit 1
}
Write-Output "[OK] All $($requiredFiles.Count) harness & planning files present."

# 3. Validate feature_list.json schema & status invariants
$featureCheckScript = @'
const fs = require('fs');
const data = JSON.parse(fs.readFileSync('feature_list.json', 'utf8'));
if (!Array.isArray(data.features) || data.features.length === 0) {
  throw new Error('feature_list.json must contain a non-empty features array');
}
const allowed = new Set(['not_started', 'in_progress', 'blocked', 'passing']);
const ids = new Set();
let inProgress = [];
let passing = 0;
let nextPending = null;
const sorted = [...data.features].sort((a, b) => a.priority - b.priority);
for (const f of sorted) {
  for (const key of ['id', 'priority', 'area', 'title', 'user_visible_behavior', 'status', 'verification']) {
    if (f[key] === undefined || f[key] === null || f[key] === '') {
      throw new Error(`Feature ${f.id || '?'} missing required field: ${key}`);
    }
  }
  if (!Array.isArray(f.verification) || f.verification.length === 0) {
    throw new Error(`Feature ${f.id} must have non-empty verification array`);
  }
  if (ids.has(f.id)) throw new Error(`Duplicate feature id: ${f.id}`);
  ids.add(f.id);
  if (!allowed.has(f.status)) throw new Error(`Invalid status '${f.status}' on ${f.id}`);
  if (f.status === 'in_progress') inProgress.push(f.id);
  if (f.status === 'passing') passing++;
  if (!nextPending && f.status !== 'passing') nextPending = f;
}
if (inProgress.length > 1) {
  throw new Error(`More than one feature in_progress: ${inProgress.join(', ')}`);
}
console.log(`[OK] feature_list.json valid: ${passing}/${sorted.length} passing, in_progress=[${inProgress.join(',') || 'none'}]`);
if (nextPending) {
  console.log(`[INFO] Next priority feature: ${nextPending.id} (${nextPending.title})`);
} else {
  console.log('[INFO] All features passing!');
}
'@

$featureCheckScript | node -
if ($LASTEXITCODE -ne 0) {
  Write-Error "[FAIL] feature_list.json validation failed."
  exit 1
}

# 4. Run Astro install & verification if scaffold exists (F-01+)
if (Test-Path (Join-Path $root 'package.json')) {
  Write-Output "[INFO] package.json detected. Running dependency & build checks..."
  if (Test-Path (Join-Path $root 'pnpm-lock.yaml')) {
    pnpm install --frozen-lockfile
  } else {
    pnpm install
  }
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

  pnpm astro check
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

  pnpm build
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

  Write-Output "[OK] Base verification passed (astro check + build)."
  Write-Output "Start dev server with: pnpm dev"
  if ($env:RUN_START_COMMAND -eq '1') {
    pnpm dev
  }
} else {
  Write-Output "[INFO] Scaffold pending (F-01): package.json not created yet."
  Write-Output "Next step: implement F-01 (Astro SSG scaffold) via pnpm."
}

exit 0

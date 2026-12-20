import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const planText = fs.readFileSync(path.join(ROOT, 'ASSET_PLAN.md'), 'utf-8');
const targets = {};
for (const line of planText.split('\n')) {
  const m = line.match(/^\|\s*(\w+)\s*\|\s*(\d+)\s*\|/);
  if (m) targets[m[1]] = Number(m[2]);
}

const manifestPath = path.join(ROOT, 'manifest.json');
const counts = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, 'utf-8')).counts
  : {};

const rows = Object.entries(targets).map(([k, target]) => {
  const done = counts[k] ?? 0;
  const missing = Math.max(0, target - done);
  const pct = target > 0 ? Math.round((done / target) * 100) : 100;
  return { category: k, target, done, missing, pct };
});

let md = '# VidCast Assets Status\n\n| Category | Done | Target | Missing | Progress |\n| --- | ---: | ---: | ---: | ---: |\n';
for (const r of rows) {
  md += `| ${r.category} | ${r.done} | ${r.target} | ${r.missing} | ${r.pct}% |\n`;
}
fs.writeFileSync(path.join(ROOT, 'STATUS.md'), md, 'utf-8');
console.table(rows);

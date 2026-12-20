import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const MAX_SVG_BYTES = 250 * 1024;
const errors = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

const checkDirs = ['characters', 'elements', 'backgrounds', 'animations', 'audio'];
let svgCount = 0;
let jsonCount = 0;
let wavCount = 0;

for (const sub of checkDirs) {
  for (const file of walk(path.join(ROOT, sub))) {
    const rel = path.relative(ROOT, file).replace(/\\/g, '/');
    const stat = fs.statSync(file);
    if (file.endsWith('.svg')) {
      svgCount++;
      if (stat.size === 0 || stat.size > MAX_SVG_BYTES) {
        errors.push(`SVG size out of bounds (${stat.size} B): ${rel}`);
      }
      const txt = fs.readFileSync(file, 'utf-8');
      if (!txt.includes('<svg') || !txt.includes('</svg>')) {
        errors.push(`Invalid SVG markup: ${rel}`);
      }
      if (/<script/i.test(txt)) {
        errors.push(`Security violation (<script> in SVG): ${rel}`);
      }
    } else if (file.endsWith('.json')) {
      jsonCount++;
      try {
        JSON.parse(fs.readFileSync(file, 'utf-8'));
      } catch (err) {
        errors.push(`Invalid JSON (${rel}): ${err.message}`);
      }
    } else if (file.endsWith('.wav')) {
      wavCount++;
      if (stat.size < 44) {
        errors.push(`Corrupt WAV file (${stat.size} B): ${rel}`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error(`Validation FAILED (${errors.length} error(s)):`);
  errors.slice(0, 30).forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}

console.log(`Validation PASSED: ${svgCount} SVGs, ${jsonCount} JSONs, ${wavCount} WAVs checked, 0 errors.`);

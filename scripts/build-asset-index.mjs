import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CATALOG_DIR = path.join(ROOT, 'catalog');
fs.mkdirSync(CATALOG_DIR, { recursive: true });

function sha256File(fullPath) {
  const buf = fs.readFileSync(fullPath);
  return { size: buf.length, sha256: crypto.createHash('sha256').update(buf).digest('hex') };
}

function fileEntry(relPath) {
  const normalized = relPath.replace(/\\/g, '/');
  const full = path.join(ROOT, normalized);
  const { size, sha256 } = sha256File(full);
  return { path: normalized, size, sha256 };
}

function readJsonSafe(p) {
  return JSON.parse(fs.readFileSync(p, 'utf-8'));
}

// Characters
const charRoot = path.join(ROOT, 'characters');
const characters = [];
if (fs.existsSync(charRoot)) {
  for (const id of fs.readdirSync(charRoot).sort()) {
    const dir = path.join(charRoot, id);
    if (!fs.statSync(dir).isDirectory()) continue;
    const metaPath = path.join(dir, 'meta.json');
    if (!fs.existsSync(metaPath)) continue;
    const meta = readJsonSafe(metaPath);
    const files = [];
    const collect = (d) => {
      for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        const f = path.join(d, e.name);
        if (e.isDirectory()) collect(f);
        else if (/\.(svg|png|json)$/i.test(e.name)) files.push(fileEntry(path.relative(ROOT, f)));
      }
    };
    collect(dir);
    characters.push({
      id: meta.id,
      name: meta.name,
      category: meta.category,
      tags: meta.tags,
      version: meta.version ?? '1.0.0',
      license: 'VidCast Assets License v1.0',
      thumb: `characters/${id}/thumb.svg`,
      fullSvg: `characters/${id}/full.svg`,
      variants: meta.variants ?? [],
      files
    });
  }
}

// Elements
const elRoot = path.join(ROOT, 'elements');
const elements = [];
if (fs.existsSync(elRoot)) {
  for (const cat of fs.readdirSync(elRoot).sort()) {
    const catDir = path.join(elRoot, cat);
    if (!fs.statSync(catDir).isDirectory()) continue;
    for (const f of fs.readdirSync(catDir).sort()) {
      if (!f.endsWith('.meta.json')) continue;
      const meta = readJsonSafe(path.join(catDir, f));
      const svgRel = `elements/${cat}/${meta.id}.svg`;
      if (!fs.existsSync(path.join(ROOT, svgRel))) continue;
      elements.push({
        id: meta.id,
        name: meta.name,
        category: cat,
        tags: meta.tags,
        version: meta.version ?? '1.0.0',
        license: 'VidCast Assets License v1.0',
        defaultLayer: meta.defaultLayer ?? 'ground',
        movesWithGround: Boolean(meta.movesWithGround),
        isVehicle: Boolean(meta.isVehicle),
        size: meta.size ?? { width: 160, height: 160 },
        thumb: svgRel,
        file: svgRel,
        files: [fileEntry(svgRel)]
      });
    }
  }
}

// Backgrounds
const bgRoot = path.join(ROOT, 'backgrounds');
const backgrounds = [];
for (const kind of ['static', 'animated']) {
  const dir = path.join(bgRoot, kind);
  if (!fs.existsSync(dir)) continue;
  for (const entry of fs.readdirSync(dir).sort()) {
    const full = path.join(dir, entry);
    if (kind === 'static' && entry.endsWith('.meta.json')) {
      const meta = readJsonSafe(full);
      const svgRel = `backgrounds/static/${meta.id}.svg`;
      if (!fs.existsSync(path.join(ROOT, svgRel))) continue;
      backgrounds.push({
        id: meta.id,
        name: meta.name,
        category: meta.category,
        type: 'static',
        tags: meta.tags,
        version: meta.version ?? '1.0.0',
        license: 'VidCast Assets License v1.0',
        thumb: svgRel,
        file: svgRel,
        layers: [],
        files: [fileEntry(svgRel)]
      });
    } else if (kind === 'animated' && fs.statSync(full).isDirectory()) {
      const metaPath = path.join(full, 'meta.json');
      if (!fs.existsSync(metaPath)) continue;
      const meta = readJsonSafe(metaPath);
      const layerFiles = (meta.layers ?? []).map((l) => fileEntry(l.file));
      const previewRel = `backgrounds/animated/${meta.id}/preview.svg`;
      const files = [...layerFiles];
      if (fs.existsSync(path.join(ROOT, previewRel))) files.push(fileEntry(previewRel));
      backgrounds.push({
        id: meta.id,
        name: meta.name,
        category: meta.category,
        type: 'animated',
        weather: meta.weather ?? 'none',
        tags: meta.tags,
        version: meta.version ?? '1.0.0',
        license: 'VidCast Assets License v1.0',
        thumb: previewRel,
        file: previewRel,
        layers: meta.layers ?? [],
        files
      });
    }
  }
}

// Animations
const charAnims = [];
const elAnims = [];
const loadAnims = (sub, target) => {
  const d = path.join(ROOT, 'animations', sub);
  if (!fs.existsSync(d)) return;
  for (const f of fs.readdirSync(d).sort()) {
    if (!f.endsWith('.json')) continue;
    const def = readJsonSafe(path.join(d, f));
    const rel = `animations/${sub}/${f}`;
    target.push({
      id: def.id,
      name: def.name,
      category: def.category ?? sub,
      duration: def.duration,
      loop: Boolean(def.loop),
      hasLocomotion: Boolean(def.locomotion),
      file: rel,
      ...sha256File(path.join(ROOT, rel))
    });
  }
};
loadAnims('character', charAnims);
loadAnims('element', elAnims);

// Transitions
const transitions = [];
const transDir = path.join(ROOT, 'animations', 'transitions');
if (fs.existsSync(transDir)) {
  for (const f of fs.readdirSync(transDir).sort()) {
    if (!f.endsWith('.json')) continue;
    const def = readJsonSafe(path.join(transDir, f));
    const rel = `animations/transitions/${f}`;
    transitions.push({
      id: def.id,
      name: def.name,
      duration: def.duration,
      effect: def.effect,
      file: rel,
      ...sha256File(path.join(ROOT, rel))
    });
  }
}

// Audio
const audio = [];
for (const kind of ['sfx', 'music']) {
  const d = path.join(ROOT, 'audio', kind);
  if (!fs.existsSync(d)) continue;
  for (const f of fs.readdirSync(d).sort()) {
    if (!f.endsWith('.wav') && !f.endsWith('.mp3')) continue;
    const rel = `audio/${kind}/${f}`;
    const id = f.replace(/\.(wav|mp3)$/i, '');
    audio.push({
      id,
      name: id.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      category: kind,
      tags: [kind, ...id.split('_')],
      version: '1.0.0',
      license: 'VidCast Assets License v1.0',
      file: rel,
      files: [fileEntry(rel)]
    });
  }
}

const pkg = readJsonSafe(path.join(ROOT, 'package.json'));
const writeCatalog = (name, data) =>
  fs.writeFileSync(path.join(CATALOG_DIR, name), JSON.stringify(data, null, 2) + '\n', 'utf-8');

writeCatalog('characters.json', { version: pkg.version, count: characters.length, items: characters });
writeCatalog('elements.json', { version: pkg.version, count: elements.length, items: elements });
writeCatalog('backgrounds.json', { version: pkg.version, count: backgrounds.length, items: backgrounds });
writeCatalog('animations.json', { version: pkg.version, characterAnimations: charAnims, elementAnimations: elAnims });
writeCatalog('transitions.json', { version: pkg.version, count: transitions.length, items: transitions });
writeCatalog('audio.json', { version: pkg.version, count: audio.length, items: audio });

const catalogFiles = [
  'catalog/characters.json',
  'catalog/elements.json',
  'catalog/backgrounds.json',
  'catalog/animations.json',
  'catalog/transitions.json',
  'catalog/audio.json'
].map(fileEntry);

const rootManifest = {
  schemaVersion: '1.0.0',
  contentVersion: pkg.version,
  generatedAt: new Date().toISOString(),
  license: 'VidCast Assets License v1.0',
  counts: {
    characters: characters.length,
    elements: elements.length,
    backgrounds: backgrounds.length,
    characterAnimations: charAnims.length,
    elementAnimations: elAnims.length,
    transitions: transitions.length,
    audio: audio.length
  },
  corePack: catalogFiles
};

fs.writeFileSync(path.join(ROOT, 'manifest.json'), JSON.stringify(rootManifest, null, 2) + '\n', 'utf-8');
console.log('Built catalog & root manifest.json:', rootManifest.counts);

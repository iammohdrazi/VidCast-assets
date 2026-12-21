import fs from 'node:fs';
import path from 'node:path';

/**
 * Generates priority Script-to-Video assets (fire, smoke, explosion, sparks, ditch,
 * excavator, rubble, emergency vehicles, warning signs, panic/rescue animations, SFX)
 * and builds catalog/search-index.json.
 */
const ROOT = process.cwd();
const OUTLINE = '#1E2430';

function ensure(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeSvg(rel, w, h, body) {
  const full = path.join(ROOT, rel);
  ensure(path.dirname(full));
  fs.writeFileSync(
    full,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">\n${body}\n</svg>\n`,
    'utf-8'
  );
}

function writeJson(rel, obj) {
  const full = path.join(ROOT, rel);
  ensure(path.dirname(full));
  fs.writeFileSync(full, JSON.stringify(obj, null, 2) + '\n', 'utf-8');
}

const S2V_ELEMENTS = [
  ['fire', 'effects', ['fire', 'flame', 'aag', 'burning', 'hot', 'emergency'], 'foreground', false, false,
    `<path d="M80 18 Q132 76 116 122 Q80 152 44 122 Q28 76 80 18 Z" fill="#F97316" stroke="${OUTLINE}" stroke-width="5"/><path d="M80 58 Q106 90 96 120 Q80 136 64 120 Q54 90 80 58 Z" fill="#FACC15"/>`],
  ['smoke', 'effects', ['smoke', 'dhua', 'cloud', 'fire', 'steam'], 'foreground', false, false,
    `<circle cx="56" cy="96" r="30" fill="#94A3B8" stroke="${OUTLINE}" stroke-width="4"/><circle cx="94" cy="76" r="36" fill="#CBD5E1" stroke="${OUTLINE}" stroke-width="4"/><circle cx="116" cy="100" r="24" fill="#64748B" stroke="${OUTLINE}" stroke-width="4"/>`],
  ['explosion', 'effects', ['explosion', 'boom', 'blast', 'dhamaka', 'burst'], 'foreground', false, false,
    `<polygon points="80,10 98,48 140,34 114,72 150,96 108,104 116,144 80,118 44,144 52,104 10,96 46,72 20,34 62,48" fill="#EF4444" stroke="${OUTLINE}" stroke-width="5"/><circle cx="80" cy="82" r="26" fill="#FACC15"/>`],
  ['sparks', 'effects', ['sparks', 'electric', 'fire', 'flash', 'energy'], 'foreground', false, false,
    `<polygon points="88,16 42,88 78,88 68,144 120,70 84,70" fill="#FACC15" stroke="${OUTLINE}" stroke-width="5" stroke-linejoin="round"/>`],
  ['ditch', 'city', ['ditch', 'hole', 'pit', 'gaddha', 'trench', 'ground'], 'ground', true, false,
    `<ellipse cx="80" cy="96" rx="68" ry="26" fill="#451A03" stroke="${OUTLINE}" stroke-width="5"/><ellipse cx="80" cy="100" rx="54" ry="18" fill="#1E1B18"/>`],
  ['excavator', 'vehicles', ['excavator', 'jcb', 'construction', 'dig', 'machine'], 'ground', true, true,
    `<rect x="20" y="72" width="76" height="44" rx="10" fill="#FACC15" stroke="${OUTLINE}" stroke-width="5"/><rect x="16" y="112" width="84" height="22" rx="11" fill="#334155" stroke="${OUTLINE}" stroke-width="5"/><path d="M90 80 L126 38 L146 66" fill="none" stroke="#F59E0B" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`],
  ['rubble', 'workplaces', ['rubble', 'debris', 'bricks', 'malba', 'broken'], 'ground', true, false,
    `<polygon points="18,128 48,74 92,86 142,128" fill="#64748B" stroke="${OUTLINE}" stroke-width="5"/><rect x="64" y="98" width="28" height="16" rx="3" fill="#94A3B8" stroke="${OUTLINE}" stroke-width="4"/>`],
  ['ambulance', 'vehicles', ['ambulance', 'hospital', 'medical', 'siren', 'emergency'], 'ground', true, true,
    `<rect x="14" y="42" width="132" height="72" rx="12" fill="#FFFFFF" stroke="${OUTLINE}" stroke-width="5"/><rect x="52" y="60" width="12" height="34" fill="#EF4444"/><rect x="41" y="71" width="34" height="12" fill="#EF4444"/><circle cx="46" cy="118" r="16" fill="#1E293B"/><circle cx="116" cy="118" r="16" fill="#1E293B"/>`],
  ['fire_truck', 'vehicles', ['fire_truck', 'firefighter', 'engine', 'siren', 'aag'], 'ground', true, true,
    `<rect x="14" y="44" width="132" height="70" rx="12" fill="#DC2626" stroke="${OUTLINE}" stroke-width="5"/><rect x="26" y="30" width="88" height="14" rx="5" fill="#CBD5E1" stroke="${OUTLINE}" stroke-width="4"/><circle cx="46" cy="118" r="16" fill="#1E293B"/><circle cx="116" cy="118" r="16" fill="#1E293B"/>`],
  ['police_car', 'vehicles', ['police_car', 'cop', 'siren', 'thana', 'emergency'], 'ground', true, true,
    `<rect x="16" y="66" width="128" height="44" rx="12" fill="#1E3A8A" stroke="${OUTLINE}" stroke-width="5"/><rect x="58" y="42" width="44" height="14" rx="5" fill="#EF4444" stroke="${OUTLINE}" stroke-width="4"/><circle cx="46" cy="114" r="15" fill="#1E293B"/><circle cx="116" cy="114" r="15" fill="#1E293B"/>`],
  ['warning_sign', 'city', ['warning', 'danger', 'caution', 'sign', 'khatra'], 'ground', true, false,
    `<rect x="74" y="96" width="12" height="52" fill="#64748B" stroke="${OUTLINE}" stroke-width="4"/><polygon points="80,18 134,104 26,104" fill="#FACC15" stroke="${OUTLINE}" stroke-width="5" stroke-linejoin="round"/><line x1="80" y1="48" x2="80" y2="76" stroke="${OUTLINE}" stroke-width="8" stroke-linecap="round"/><circle cx="80" cy="89" r="5" fill="${OUTLINE}"/>`]
];

for (const [id, cat, tags, layer, movesG, isVeh, body] of S2V_ELEMENTS) {
  writeSvg(`elements/${cat}/${id}.svg`, 160, 160, body);
  writeJson(`elements/${cat}/${id}.meta.json`, {
    id,
    name: id.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    version: '1.0.0',
    defaultLayer: layer,
    movesWithGround: movesG,
    isVehicle: isVeh,
    size: { width: 160, height: 160 },
    tags: [...tags, cat, 'script-to-video', 'flat vector', 'cartoon'],
    aiHints: { groundAnchored: movesG }
  });
}

// Priority Script-to-Video animations
const S2V_ANIMS = ['panic_run', 'fall', 'crawl', 'rescue', 'climb_ladder', 'dig', 'shout', 'hug', 'point_sky'];
for (const id of S2V_ANIMS) {
  const isLoco = id === 'panic_run';
  writeJson(`animations/character/${id}.json`, {
    id,
    name: id.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    category: isLoco ? 'locomotion' : 'action',
    duration: isLoco ? 0.55 : 1.2,
    loop: true,
    easing: 'easeInOutSine',
    ...(isLoco ? { locomotion: { strideLength: 230, cyclesPerSecond: 1.8 } } : {}),
    keyframes: [
      { time: 0, parts: { torso: { y: 0, rotation: 0 }, upperArmR: { rotation: -20 } } },
      { time: 0.5, parts: { torso: { y: -12, rotation: 8 }, upperArmR: { rotation: -120 } } },
      { time: 1, parts: { torso: { y: 0, rotation: 0 }, upperArmR: { rotation: -20 } } }
    ]
  });
}

// Priority Script-to-Video SFX
function writeWav(rel, freq, dur) {
  const full = path.join(ROOT, rel);
  ensure(path.dirname(full));
  const sr = 22050;
  const n = Math.floor(sr * dur);
  const buf = Buffer.alloc(44 + n * 2);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + n * 2, 4);
  buf.write('WAVEfmt ', 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(sr, 24);
  buf.writeUInt32LE(sr * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const env = Math.max(0, 1 - i / n);
    buf.writeInt16LE(Math.floor(32767 * 0.25 * env * Math.sin(2 * Math.PI * freq * t)), 44 + i * 2);
  }
  fs.writeFileSync(full, buf);
}
writeWav('audio/sfx/fire_crackle.wav', 180, 0.45);
writeWav('audio/sfx/alarm_bell.wav', 960, 0.4);
writeWav('audio/sfx/siren_loop.wav', 720, 0.55);
writeWav('audio/sfx/crash_impact.wav', 120, 0.35);

// Build lightweight catalog/search-index.json
const catalogDir = path.join(ROOT, 'catalog');
if (fs.existsSync(catalogDir)) {
  const entries = [];
  for (const fname of ['characters.json', 'elements.json', 'backgrounds.json', 'audio.json']) {
    const fp = path.join(catalogDir, fname);
    if (!fs.existsSync(fp)) continue;
    const data = JSON.parse(fs.readFileSync(fp, 'utf-8'));
    for (const it of data.items ?? []) {
      entries.push({
        id: it.id,
        name: it.name,
        category: it.category,
        kind: fname.replace('.json', ''),
        tags: it.tags ?? []
      });
    }
  }
  writeJson('catalog/search-index.json', { version: '1.0.0', count: entries.length, items: entries });
}

console.log('Generated Script-to-Video priority assets (11 elements, 9 animations, 4 SFX) and catalog/search-index.json.');

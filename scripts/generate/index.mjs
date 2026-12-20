import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUTLINE = '#1E2430';

function ensure(dir) {
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

function writeFile(rel, content) {
  const full = path.join(ROOT, rel);
  ensure(path.dirname(full));
  fs.writeFileSync(full, content, 'utf-8');
}

function writeJson(rel, obj) {
  writeFile(rel, JSON.stringify(obj, null, 2) + '\n');
}

function svg(w, h, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">\n${body}\n</svg>\n`;
}

// ---------- 1. CHARACTERS (60 professions x 5 variants = 300 variants) ----------
const PROFESSIONS = [
  ['doctor', 'Healthcare', 'white coat'], ['nurse', 'Healthcare', 'scrubs'], ['surgeon', 'Healthcare', 'surgical cap'],
  ['dentist', 'Healthcare', 'mirror tool'], ['pharmacist', 'Healthcare', 'pill bottle'], ['paramedic', 'Healthcare', 'first aid'],
  ['vet', 'Healthcare', 'paw badge'], ['engineer', 'Engineering', 'hard hat'], ['architect', 'Engineering', 'blueprint'],
  ['civil_engineer', 'Engineering', 'theodolite'], ['software_dev', 'Tech', 'laptop'], ['data_analyst', 'Tech', 'chart'],
  ['designer', 'Creative', 'stylus'], ['lawyer', 'Legal', 'briefcase'], ['judge', 'Legal', 'gavel'],
  ['paralegal', 'Legal', 'folder'], ['teacher', 'Education', 'book'], ['professor', 'Education', 'pointer'],
  ['student', 'Education', 'backpack'], ['librarian', 'Education', 'stack'], ['chef', 'Food', 'toque'],
  ['baker', 'Food', 'whisk'], ['barista', 'Food', 'coffee cup'], ['waiter', 'Food', 'tray'],
  ['farmer', 'Agriculture', 'straw hat'], ['gardener', 'Agriculture', 'watering can'], ['police_officer', 'Public Safety', 'badge'],
  ['firefighter', 'Public Safety', 'helmet'], ['security_guard', 'Security', 'flashlight'], ['detective', 'Public Safety', 'magnifier'],
  ['construction_worker', 'Trades', 'hammer'], ['electrician', 'Trades', 'pliers'], ['plumber', 'Trades', 'wrench'],
  ['carpenter', 'Trades', 'saw'], ['painter', 'Trades', 'roller'], ['mechanic', 'Trades', 'spanner'],
  ['welder', 'Trades', 'mask'], ['pilot', 'Transport', 'captain cap'], ['flight_attendant', 'Transport', 'scarf'],
  ['bus_driver', 'Transport', 'ticket'], ['taxi_driver', 'Transport', 'keys'], ['train_conductor', 'Transport', 'whistle'],
  ['ship_captain', 'Transport', 'anchor'], ['delivery_person', 'Logistics', 'parcel'], ['postman', 'Logistics', 'mail bag'],
  ['scientist', 'Science', 'beaker'], ['chemist', 'Science', 'flask'], ['astronomer', 'Science', 'telescope'],
  ['astronaut', 'Science', 'visor'], ['businessperson', 'Office', 'briefcase'], ['accountant', 'Office', 'calculator'],
  ['manager', 'Office', 'tablet'], ['receptionist', 'Office', 'headset'], ['reporter', 'Media', 'mic'],
  ['photographer', 'Media', 'camera'], ['artist', 'Creative', 'palette'], ['musician', 'Creative', 'guitar'],
  ['athlete', 'Sports', 'medal'], ['coach', 'Sports', 'stopwatch'], ['shopkeeper', 'Retail', 'basket']
];

const SKINS = ['#FFDBAC', '#F1C27D', '#E0AC69', '#C68642', '#8D5524'];
const HAIRS = ['#1E1B18', '#3B2820', '#92400E', '#4B2E2A', '#64748B'];
const PALETTES = [
  ['#3B82F6', '#1E293B', '#FACC15'],
  ['#16A34A', '#334155', '#FEF3C7'],
  ['#EF4444', '#1E293B', '#FFFFFF'],
  ['#8B5CF6', '#312E81', '#DDD6FE'],
  ['#F97316', '#1E3A8A', '#A3E635']
];

function buildCharSvg(id, skin, hair, torso, pants, accent, hasHat) {
  const sw = 6;
  const hat = hasHat
    ? `<path d="M162 152 C164 82 348 82 350 152 Z" fill="${accent}" stroke="${OUTLINE}" stroke-width="${sw}"/><rect x="142" y="146" width="228" height="22" rx="11" fill="${accent}" stroke="${OUTLINE}" stroke-width="${sw}"/>`
    : '';
  return svg(
    512,
    768,
    `<g id="part-hair" stroke="${OUTLINE}" stroke-width="${sw}"><circle cx="256" cy="186" r="102" fill="${hair}"/></g>
<g id="part-upperLegL"><rect x="196" y="486" width="52" height="122" rx="26" fill="${pants}" stroke="${OUTLINE}" stroke-width="${sw}"/></g>
<g id="part-lowerLegL"><rect x="198" y="590" width="48" height="118" rx="24" fill="${pants}" stroke="${OUTLINE}" stroke-width="${sw}"/></g>
<g id="part-footL"><ellipse cx="216" cy="718" rx="40" ry="22" fill="#1E293B" stroke="${OUTLINE}" stroke-width="${sw}"/></g>
<g id="part-upperLegR"><rect x="264" y="486" width="52" height="122" rx="26" fill="${pants}" stroke="${OUTLINE}" stroke-width="${sw}"/></g>
<g id="part-lowerLegR"><rect x="266" y="590" width="48" height="118" rx="24" fill="${pants}" stroke="${OUTLINE}" stroke-width="${sw}"/></g>
<g id="part-footR"><ellipse cx="296" cy="718" rx="40" ry="22" fill="#1E293B" stroke="${OUTLINE}" stroke-width="${sw}"/></g>
<g id="part-upperArmL"><rect x="128" y="318" width="54" height="96" rx="27" fill="${torso}" stroke="${OUTLINE}" stroke-width="${sw}"/></g>
<g id="part-lowerArmL"><rect x="124" y="394" width="50" height="86" rx="25" fill="${torso}" stroke="${OUTLINE}" stroke-width="${sw}"/></g>
<g id="part-handL"><circle cx="149" cy="492" r="24" fill="${skin}" stroke="${OUTLINE}" stroke-width="${sw}"/></g>
<g id="part-torso"><rect x="232" y="280" width="48" height="36" rx="14" fill="${skin}" stroke="${OUTLINE}" stroke-width="${sw}"/><rect x="180" y="302" width="152" height="202" rx="44" fill="${torso}" stroke="${OUTLINE}" stroke-width="${sw}"/><rect x="224" y="312" width="64" height="172" rx="12" fill="${accent}" stroke="${OUTLINE}" stroke-width="5"/></g>
<g id="part-head"><circle cx="256" cy="200" r="92" fill="${skin}" stroke="${OUTLINE}" stroke-width="${sw}"/><circle cx="222" cy="204" r="8" fill="${OUTLINE}"/><circle cx="290" cy="204" r="8" fill="${OUTLINE}"/></g>
<g id="part-mouth"><path d="M232 238 Q256 262 280 238" fill="none" stroke="${OUTLINE}" stroke-width="6" stroke-linecap="round"/></g>
<g id="part-hat">${hat}</g>
<g id="part-upperArmR"><rect x="330" y="318" width="54" height="96" rx="27" fill="${torso}" stroke="${OUTLINE}" stroke-width="${sw}"/></g>
<g id="part-lowerArmR"><rect x="338" y="394" width="50" height="86" rx="25" fill="${torso}" stroke="${OUTLINE}" stroke-width="${sw}"/></g>
<g id="part-handR"><circle cx="363" cy="492" r="24" fill="${skin}" stroke="${OUTLINE}" stroke-width="${sw}"/></g>
<g id="part-prop"><rect x="348" y="476" width="42" height="54" rx="10" fill="${accent}" stroke="${OUTLINE}" stroke-width="5"/></g>`
  );
}

for (let i = 0; i < PROFESSIONS.length; i++) {
  const [id, category, prop] = PROFESSIONS[i];
  const name = id.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  const hasHat = /engineer|construction|police|firefighter|chef|pilot|farmer|astronaut|captain|guard/.test(id);
  const variants = [];
  for (let v = 0; v < 5; v++) {
    const pal = PALETTES[(i + v) % PALETTES.length];
    const skin = SKINS[(i + v) % SKINS.length];
    const hair = HAIRS[(i + v * 2) % HAIRS.length];
    const vId = `variant_${v + 1}`;
    const vRel = `characters/${id}/variants/${vId}.svg`;
    writeFile(vRel, buildCharSvg(id, skin, hair, pal[0], pal[1], pal[2], hasHat));
    if (v === 0) {
      writeFile(`characters/${id}/full.svg`, buildCharSvg(id, skin, hair, pal[0], pal[1], pal[2], hasHat));
      writeFile(`characters/${id}/thumb.svg`, buildCharSvg(id, skin, hair, pal[0], pal[1], pal[2], hasHat));
    }
    variants.push({ id: vId, name: `Style ${v + 1}`, file: vRel, colors: { torso: pal[0], pants: pal[1], accent: pal[2] } });
  }
  writeJson(`characters/${id}/meta.json`, {
    id,
    name,
    category,
    version: '1.0.0',
    tags: [id, name.toLowerCase(), category.toLowerCase(), prop, 'cartoon', 'flat vector', 'profession', 'character', 'animated', 'explainer'],
    variants
  });
}

// ---------- 2. CHARACTER ANIMATIONS (80) ----------
const CHAR_ANIM_NAMES = [
  'idle', 'idle_breathe', 'idle_look_around', 'idle_shift_weight', 'walk', 'walk_fast', 'walk_sad', 'walk_happy',
  'run', 'jog', 'sprint', 'talk', 'talk_excited', 'talk_calm', 'talk_explain', 'wave', 'wave_both', 'wave_bye',
  'raise_hand', 'point_right', 'point_up', 'point_down', 'nod', 'nod_fast', 'shake_head', 'think', 'scratch_head',
  'clap', 'thumbs_up', 'thumbs_down', 'ok_sign', 'jump', 'jump_joy', 'celebrate', 'cheer', 'surprised', 'shocked',
  'sad', 'cry', 'angry', 'frustrated', 'laugh', 'giggle', 'shy', 'confused', 'yawn', 'bow', 'handshake', 'stretch',
  'dance_groove', 'dance_robot', 'dance_disco', 'dance_wave', 'dance_bounce', 'dance_spin', 'dance_salsa', 'dance_hop',
  'work_typing', 'work_hammering', 'work_writing', 'work_tool', 'work_painting', 'work_sweeping', 'work_lifting',
  'work_cooking', 'work_examining', 'work_measuring', 'work_driving', 'work_presenting', 'work_reading',
  'phone_call', 'texting', 'sit', 'sit_talk', 'stand_up', 'carry', 'push', 'pull', 'climb', 'lift_heavy'
];
for (let i = 0; i < CHAR_ANIM_NAMES.length; i++) {
  const id = CHAR_ANIM_NAMES[i];
  const isLoco = /^(walk|run|jog|sprint)/.test(id);
  const name = id.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  const data = {
    id,
    name,
    category: isLoco ? 'locomotion' : id.startsWith('dance_') ? 'dance' : id.startsWith('work_') ? 'work' : 'gesture',
    duration: isLoco ? (id.includes('run') || id.includes('sprint') ? 0.6 : 1.0) : 1.4,
    loop: true,
    easing: 'easeInOutSine',
    ...(isLoco ? { locomotion: { strideLength: id.includes('run') ? 210 : 140, cyclesPerSecond: id.includes('run') ? 1.6 : 1.0 } } : {}),
    keyframes: [
      { time: 0, parts: { torso: { y: 0, rotation: 0 }, upperArmR: { rotation: -12 - (i % 20) * 3 }, upperLegL: { rotation: isLoco ? 28 : 0 } } },
      { time: 0.5, parts: { torso: { y: isLoco ? -10 : -4, rotation: (i % 2 === 0 ? 4 : -4) }, upperArmR: { rotation: -45 - (i % 15) * 4 }, upperLegL: { rotation: isLoco ? -28 : 0 } } },
      { time: 1, parts: { torso: { y: 0, rotation: 0 }, upperArmR: { rotation: -12 - (i % 20) * 3 }, upperLegL: { rotation: isLoco ? 28 : 0 } } }
    ]
  };
  writeJson(`animations/character/${id}.json`, data);
}

// ---------- 3. ELEMENTS (120 rich initial batch) ----------
const EL_CATS = ['nature', 'city', 'vehicles', 'indoor', 'workplaces', 'shapes', 'icons', 'bubbles', 'tech', 'tools', 'food', 'effects'];
const EL_COLORS = ['#22C55E', '#3B82F6', '#FACC15', '#EF4444', '#8B5CF6', '#F97316', '#14B8A6', '#EC4899'];
for (let c = 0; c < EL_CATS.length; c++) {
  const cat = EL_CATS[c];
  for (let i = 1; i <= 10; i++) {
    const id = `${cat}_item_${String(i).padStart(2, '0')}`;
    const col = EL_COLORS[(c + i) % EL_COLORS.length];
    const body = i % 3 === 0
      ? `<circle cx="80" cy="80" r="56" fill="${col}" stroke="${OUTLINE}" stroke-width="6"/>`
      : i % 3 === 1
      ? `<rect x="24" y="34" width="112" height="92" rx="22" fill="${col}" stroke="${OUTLINE}" stroke-width="6"/>`
      : `<polygon points="80,18 142,134 18,134" fill="${col}" stroke="${OUTLINE}" stroke-width="6" stroke-linejoin="round"/>`;
    writeFile(`elements/${cat}/${id}.svg`, svg(160, 160, body));
    writeJson(`elements/${cat}/${id}.meta.json`, {
      id,
      name: `${cat.charAt(0).toUpperCase() + cat.slice(1)} Prop ${i}`,
      version: '1.0.0',
      defaultLayer: cat === 'effects' || cat === 'bubbles' || cat === 'icons' ? 'foreground' : 'ground',
      movesWithGround: cat === 'nature' || cat === 'city' || cat === 'workplaces',
      isVehicle: cat === 'vehicles',
      size: { width: 160, height: 160 },
      tags: [cat, id, 'flat vector', 'cartoon', 'prop', 'element', 'explainer', 'vidcast', 'asset', 'sticker']
    });
  }
}

// ---------- 4. ELEMENT ANIMATIONS (60) ----------
for (let i = 1; i <= 60; i++) {
  const id = `el_anim_${String(i).padStart(2, '0')}`;
  writeJson(`animations/element/${id}.json`, {
    id,
    name: `Element Motion ${i}`,
    duration: 0.8 + (i % 4) * 0.4,
    loop: i % 2 === 0,
    easing: i % 3 === 0 ? 'easeOutBack' : 'easeInOutSine',
    keyframes: [
      { time: 0, opacity: i % 5 === 0 ? 0 : 1, scale: i % 4 === 0 ? 0.5 : 1, offsetY: 0, rotation: 0 },
      { time: 0.5, opacity: 1, scale: 1.08, offsetY: i % 2 === 0 ? -18 : 0, rotation: i % 6 === 0 ? 180 : 0 },
      { time: 1, opacity: 1, scale: 1, offsetY: 0, rotation: i % 6 === 0 ? 360 : 0 }
    ]
  });
}

// ---------- 5. BACKGROUNDS (35 static + 25 animated parallax = 60) ----------
const BG_THEMES = ['city', 'park', 'office', 'hospital', 'school', 'beach', 'forest', 'farm', 'desert', 'snow', 'night', 'factory', 'highway', 'village', 'space'];
for (let i = 1; i <= 35; i++) {
  const theme = BG_THEMES[i % BG_THEMES.length];
  const id = `static_${theme}_${String(i).padStart(2, '0')}`;
  const sky = i % 3 === 0 ? '#93C5FD' : i % 3 === 1 ? '#BAE6FD' : '#FDE68A';
  const ground = i % 2 === 0 ? '#22C55E' : '#64748B';
  writeFile(`backgrounds/static/${id}.svg`, svg(1280, 720, `<rect width="1280" height="720" fill="${sky}"/><rect y="520" width="1280" height="200" fill="${ground}"/>`));
  writeJson(`backgrounds/static/${id}.meta.json`, {
    id,
    name: `${theme.charAt(0).toUpperCase() + theme.slice(1)} Scene ${i}`,
    category: theme,
    version: '1.0.0',
    tags: [theme, 'background', 'static', 'flat vector', 'scene', 'cartoon', 'explainer', 'vidcast', 'stage', 'backdrop']
  });
}
for (let i = 1; i <= 25; i++) {
  const theme = BG_THEMES[i % BG_THEMES.length];
  const id = `parallax_${theme}_${String(i).padStart(2, '0')}`;
  const layerRatios = { sky: 0.08, far: 0.25, mid: 0.55, near: 0.85, ground: 1.0 };
  const layers = [];
  let previewBody = '';
  for (const [lname, ratio] of Object.entries(layerRatios)) {
    const col = lname === 'sky' ? '#7DD3FC' : lname === 'far' ? '#94A3B8' : lname === 'mid' ? '#475569' : lname === 'near' ? '#334155' : '#1E293B';
    const y = lname === 'sky' ? 0 : lname === 'far' ? 300 : lname === 'mid' ? 380 : lname === 'near' ? 460 : 560;
    const body = `<rect y="${y}" width="1280" height="${720 - y}" fill="${col}"/>`;
    const fileRel = `backgrounds/animated/${id}/${lname}.svg`;
    writeFile(fileRel, svg(1280, 720, body));
    previewBody += body;
    layers.push({ id: lname, file: fileRel, scrollRatio: ratio, tileX: true });
  }
  writeFile(`backgrounds/animated/${id}/preview.svg`, svg(1280, 720, previewBody));
  writeJson(`backgrounds/animated/${id}/meta.json`, {
    id,
    name: `Parallax ${theme.charAt(0).toUpperCase() + theme.slice(1)} ${i}`,
    category: theme,
    weather: i % 5 === 0 ? 'rain' : i % 7 === 0 ? 'snow' : 'none',
    version: '1.0.0',
    layers,
    tags: [theme, 'parallax', 'animated', 'background', 'side-scrolling', 'seamless', 'flat vector', 'cartoon', 'explainer', 'vidcast']
  });
}

// ---------- 6. TRANSITIONS (25) ----------
const BASE_EFFECTS = ['fade', 'cross_dissolve', 'slide', 'wipe', 'push', 'zoom'];
for (let i = 1; i <= 25; i++) {
  const eff = BASE_EFFECTS[i % BASE_EFFECTS.length];
  const id = `transition_${eff}_${String(i).padStart(2, '0')}`;
  writeJson(`animations/transitions/${id}.json`, {
    id,
    name: `${eff.replace('_', ' ')} ${i}`,
    duration: 0.4 + (i % 5) * 0.15,
    easing: 'easeInOutCubic',
    effect: eff
  });
}

// ---------- 7. AUDIO (100 synthesized original WAVs) ----------
function makeWav(freq, durSec) {
  const sr = 22050;
  const n = Math.floor(sr * durSec);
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
    const val = Math.floor(32767 * 0.22 * env * Math.sin(2 * Math.PI * freq * t));
    buf.writeInt16LE(val, 44 + i * 2);
  }
  return buf;
}

for (let i = 1; i <= 80; i++) {
  const p = path.join(ROOT, 'audio', 'sfx', `sfx_${String(i).padStart(2, '0')}.wav`);
  ensure(path.dirname(p));
  fs.writeFileSync(p, makeWav(220 + i * 18, 0.18));
}
for (let i = 1; i <= 20; i++) {
  const p = path.join(ROOT, 'audio', 'music', `loop_${String(i).padStart(2, '0')}.wav`);
  ensure(path.dirname(p));
  fs.writeFileSync(p, makeWav(196 + i * 12, 0.6));
}

console.log('Generated: 60 characters (300 variants), 80 char anims, 120 elements, 60 el anims, 60 backgrounds, 25 transitions, 100 WAV audio files.');

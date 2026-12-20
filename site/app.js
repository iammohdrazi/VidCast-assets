const root = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
  });
}

const searchEl = document.getElementById('asset-search');
const catEl = document.getElementById('asset-category');
const gridEl = document.getElementById('asset-grid');
let cachedItems = [];

async function loadCatalog(category) {
  if (!gridEl) return;
  gridEl.innerHTML = '<p class="tiny-note">Loading catalog...</p>';
  try {
    const res = await fetch(`../catalog/${category}.json`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    cachedItems = data.items || [];
    renderItems();
  } catch {
    gridEl.innerHTML =
      '<p class="tiny-note">Catalog preview available when served via GitHub Pages or a local HTTP server.</p>';
  }
}

function renderItems() {
  if (!gridEl) return;
  const q = (searchEl?.value || '').trim().toLowerCase();
  const filtered = cachedItems
    .filter((it) => {
      if (!q) return true;
      return (
        (it.name || '').toLowerCase().includes(q) ||
        (it.category || '').toLowerCase().includes(q) ||
        (it.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    })
    .slice(0, 60);

  if (filtered.length === 0) {
    gridEl.innerHTML = '<p class="tiny-note">No matching assets found.</p>';
    return;
  }

  gridEl.innerHTML = filtered
    .map((it) => {
      const thumb = it.thumb ? `<img loading="lazy" src="../${it.thumb}" alt="${it.name}" />` : '';
      return `<div class="asset-tile">${thumb}<div class="name">${it.name}</div><div class="cat">${it.category}</div></div>`;
    })
    .join('');
}

searchEl?.addEventListener('input', renderItems);
catEl?.addEventListener('change', () => loadCatalog(catEl.value));
loadCatalog('characters');

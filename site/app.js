const root = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    root.setAttribute('data-theme', isLight ? 'dark' : 'light');
    if (themeIcon) themeIcon.textContent = isLight ? '☀' : '☾';
  });
}

// Fetch live manifest counts for the hero stats bar
fetch('./catalog/characters.json')
  .then((r) => (r.ok ? r.json() : null))
  .then((d) => {
    if (d?.count) document.getElementById('stat-chars').textContent = `${d.count}`;
  })
  .catch(() => {});
fetch('./catalog/elements.json')
  .then((r) => (r.ok ? r.json() : null))
  .then((d) => {
    if (d?.count) document.getElementById('stat-elements').textContent = `${d.count}`;
  })
  .catch(() => {});
fetch('./catalog/backgrounds.json')
  .then((r) => (r.ok ? r.json() : null))
  .then((d) => {
    if (d?.count) document.getElementById('stat-bgs').textContent = `${d.count}`;
  })
  .catch(() => {});
fetch('./catalog/animations.json')
  .then((r) => (r.ok ? r.json() : null))
  .then((d) => {
    if (d) {
      const total = (d.characterAnimations?.length || 0) + (d.elementAnimations?.length || 0);
      if (total > 0) document.getElementById('stat-anims').textContent = `${total}`;
    }
  })
  .catch(() => {});
fetch('./catalog/audio.json')
  .then((r) => (r.ok ? r.json() : null))
  .then((d) => {
    if (d?.count) document.getElementById('stat-audio').textContent = `${d.count}`;
  })
  .catch(() => {});

// Interactive asset browser
const searchEl = document.getElementById('asset-search');
const gridEl = document.getElementById('asset-grid');
const metaEl = document.getElementById('asset-meta');
const moreWrap = document.getElementById('asset-more-wrap');
const moreBtn = document.getElementById('asset-more-btn');
const tabs = Array.from(document.querySelectorAll('.tab-pill'));

let activeCategory = 'characters';
let cachedItems = [];
let visibleLimit = 24;

async function loadCatalog(category) {
  activeCategory = category;
  visibleLimit = 24;
  if (!gridEl) return;
  gridEl.innerHTML = '<p class="tiny-note">Loading catalog...</p>';
  try {
    const res = await fetch(`./catalog/${category}.json`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    cachedItems = data.items || [];
    renderItems();
  } catch {
    gridEl.innerHTML =
      '<p class="tiny-note">Catalog preview loads automatically once deployed via GitHub Pages (Source: GitHub Actions).</p>';
    if (metaEl) metaEl.textContent = '';
    if (moreWrap) moreWrap.style.display = 'none';
  }
}

function renderItems() {
  if (!gridEl) return;
  const q = (searchEl?.value || '').trim().toLowerCase();
  const filtered = cachedItems.filter((it) => {
    if (!q) return true;
    return (
      (it.name || '').toLowerCase().includes(q) ||
      (it.category || '').toLowerCase().includes(q) ||
      (it.tags || []).some((t) => t.toLowerCase().includes(q))
    );
  });

  if (metaEl) {
    metaEl.textContent = `Showing ${Math.min(visibleLimit, filtered.length)} of ${filtered.length} ${activeCategory}`;
  }

  const slice = filtered.slice(0, visibleLimit);
  if (slice.length === 0) {
    gridEl.innerHTML = '<p class="tiny-note">No matching assets found.</p>';
  } else {
    gridEl.innerHTML = slice
      .map((it) => {
        const thumbUrl = it.thumb
          ? `https://raw.githubusercontent.com/iammohdrazi/VidCast-assets/main/${it.thumb}`
          : '';
        const img = thumbUrl
          ? `<img loading="lazy" src="${thumbUrl}" alt="${it.name}" />`
          : `<div style="height:88px;display:grid;place-items:center;font-size:28px;color:#8b5cf6;">♪</div>`;
        return `<div class="asset-tile">${img}<div class="name">${it.name}</div><div class="cat">${it.category}</div></div>`;
      })
      .join('');
  }

  if (moreWrap) {
    moreWrap.style.display = filtered.length > visibleLimit ? 'block' : 'none';
  }
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    loadCatalog(tab.dataset.cat);
  });
});

searchEl?.addEventListener('input', () => {
  visibleLimit = 24;
  renderItems();
});

moreBtn?.addEventListener('click', () => {
  visibleLimit += 24;
  renderItems();
});

loadCatalog('characters');

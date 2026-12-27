/* ==========================================================================
   Neoclassical Villa — Multi-Angle Architectural Gallery Interactions
   ========================================================================== */

const VIEWS = [
  {
    id: 'front-elevation',
    plate: '01',
    title: 'Front Straight Elevation',
    subtitle: 'Daylight · Orthographic Eye-Level',
    category: 'elevation',
    badge: 'New Render',
    isOriginal: false,
    src: 'assets/front-elevation.jpg',
    originalFile: 'villa_front_elevation_1798370454824.jpg',
    resolution: '1344 × 756',
    size: '855.6 KB',
    description: 'Head-on symmetrical daylight study capturing the horizontal limestone coursing, paired champagne-gold gates with brass medallions, dark granite central pier, and flanking bougainvillea walls.',
    featured: true,
  },
  {
    id: 'blue-hour-dusk',
    plate: '02',
    title: 'Blue-Hour Dusk / Warm-Lit View',
    subtitle: 'Twilight · Exterior Lighting Study',
    category: 'elevation',
    badge: 'New Render · v3',
    isOriginal: false,
    src: 'assets/blue-hour-dusk.jpg',
    originalFile: 'villa_blue_hour_dusk_v3_1798370491727.jpg',
    resolution: '1344 × 756',
    size: '789.7 KB',
    description: 'Deep cobalt sky contrasted against warm recessed soffit downlights, vertical facade wall sconces, glowing amber interiors, and uplighted bonsai planters reflecting across damp cobblestones.',
  },
  {
    id: 'birds-eye-overview',
    plate: '03',
    title: "High Bird's-Eye Site Overview",
    subtitle: 'Elevated · Full Plot Context',
    category: 'aerial',
    badge: 'New Render',
    isOriginal: false,
    src: 'assets/birds-eye-overview.jpg',
    originalFile: 'villa_birds_eye_site_overview_1798370839744.jpg',
    resolution: '1344 × 756',
    size: '975.8 KB',
    description: 'High elevated overview unveiling the rooftop pergola lounge, paved side driveway, rear perimeter garden, outdoor seating zones, and lush tropical tree canopy surrounding the plot.',
  },
  {
    id: 'aerial-drone-front-left',
    plate: '04',
    title: 'Aerial Drone 3/4 (Front-Left)',
    subtitle: 'Drone Altitude · Left Approach',
    category: 'aerial',
    badge: 'New Render · v2',
    isOriginal: false,
    src: 'assets/aerial-drone-front-left.jpg',
    originalFile: 'villa_aerial_drone_34_front_left_v2_1798370853209.jpg',
    resolution: '1344 × 756',
    size: '984.3 KB',
    description: 'Sweeping front-left aerial angle highlighting the interplay between the stepped rooftop parapet, cantilevered cornice planes, ironwork terrace railings, and side courtyard greenery.',
  },
  {
    id: 'canopy-tower-closeup',
    plate: '05',
    title: 'Right Sculptural Double-Column Canopy Tower',
    subtitle: 'Low-Angle Close-Up · Detail Study',
    category: 'detail',
    badge: 'New Render · Final',
    isOriginal: false,
    src: 'assets/canopy-tower-closeup.jpg',
    originalFile: 'villa_canopy_tower_closeup_final_1798371046423.jpg',
    resolution: '1344 × 756',
    size: '630.8 KB',
    description: 'Dramatic upward study showcasing the fluted classical pilasters, deep cornice mouldings, cantilevered tower volume, twin rooftop canopy columns, teak soffit planks, and scrollwork balustrade.',
  },
  {
    id: 'original-reference',
    plate: '06',
    title: 'Original 3/4 Daylight Reference',
    subtitle: 'Source Photo · Master Input',
    category: 'elevation',
    badge: 'Original Photo',
    isOriginal: true,
    src: 'assets/original-reference.jpg',
    originalFile: 'media_1798369066155_4ef9fbe3.jpg',
    resolution: '2000 × 1125',
    size: '1305.3 KB',
    description: 'The uploaded master daylight photograph that anchored geometry, materials, landscaping, and proportions across every generated cloud concept render in this gallery.',
  },
];

const PENDING_ANGLES = [
  {
    title: 'Front-Right 3/4 Daylight',
    note: 'Opposite three-quarter elevation spotlighting the canopy tower corner and right boundary wall.',
  },
  {
    title: 'Wide Street Approach (Left)',
    note: 'Low pedestrian street perspective leading past the left bougainvillea planter wall toward the entry gates.',
  },
  {
    title: 'Champagne-Gold Gate & Brass Medallion',
    note: 'Macro architectural study of the slatted gold metalwork, sculpted sun medallion, and granite piers.',
  },
  {
    title: 'Black SUV & Granite Wall Hero',
    note: 'Editorial automotive framing along the wet cobbled apron beside the honed basalt feature wall.',
  },
  {
    title: 'Balcony Soffit & Wrought-Iron Scrollwork',
    note: 'Intimate detail of the warm teak plank ceiling, recessed downlights, and ornate railing curves.',
  },
  {
    title: 'Rooftop Terrace / Inside Porch / Sunset / Front Dusk',
    note: 'Eye-level pergola lounge, covered veranda interior, golden-hour sunset, and straight front dusk views.',
  },
];

const state = {
  filter: 'all',
  lightboxIndex: 0,
  zoomed: false,
  split: 50,
};

/* ---------- Theme Toggle ---------- */
const htmlEl = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeLabel = document.getElementById('themeLabel');

const savedTheme = localStorage.getItem('villa-gallery-theme');
if (savedTheme === 'daylight' || savedTheme === 'dusk') {
  setTheme(savedTheme);
}

function setTheme(theme) {
  htmlEl.setAttribute('data-theme', theme);
  themeLabel.textContent = theme === 'dusk' ? 'Blue-Hour' : 'Daylight';
  localStorage.setItem('villa-gallery-theme', theme);
}

themeToggle.addEventListener('click', () => {
  const next = htmlEl.getAttribute('data-theme') === 'dusk' ? 'daylight' : 'dusk';
  setTheme(next);
});

/* ---------- Header Scroll & Progress ---------- */
const siteHeader = document.getElementById('siteHeader');
const scrollProgress = document.getElementById('scrollProgress');

function updateScrollUI() {
  const y = window.scrollY;
  siteHeader.classList.toggle('scrolled', y > 40);
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0;
  scrollProgress.style.width = `${pct}%`;
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

/* ---------- Hero Switcher ---------- */
const heroImgs = document.querySelectorAll('.hero-img');
const heroChips = document.querySelectorAll('.hero-chip');
let activeHero = 'dusk';

function showHero(target) {
  activeHero = target;
  heroImgs.forEach((img) => {
    img.classList.toggle('active', img.dataset.hero === target);
  });
  heroChips.forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.target === target);
  });
}

heroChips.forEach((chip) => {
  chip.addEventListener('click', () => showHero(chip.dataset.target));
});

document.getElementById('heroCompareBtn').addEventListener('click', () => {
  document.getElementById('compare').scrollIntoView({ behavior: 'smooth' });
});

// Subtle automatic cycle only when user hasn't scrolled past hero
setInterval(() => {
  if (window.scrollY > 400 || !document.getElementById('lightbox').hidden) return;
  const order = ['dusk', 'elevation', 'reference'];
  const next = order[(order.indexOf(activeHero) + 1) % order.length];
  showHero(next);
}, 7500);

/* ---------- Render Gallery ---------- */
const galleryGrid = document.getElementById('galleryGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderGallery() {
  const filtered = state.filter === 'all'
    ? VIEWS
    : VIEWS.filter((v) => v.category === state.filter);

  galleryGrid.innerHTML = filtered
    .map((view, idx) => {
      const isFeatured = state.filter === 'all' && idx === 0;
      const globalIdx = VIEWS.findIndex((item) => item.id === view.id);
      return `
        <article class="plate-card reveal ${isFeatured ? 'featured' : ''}" data-index="${globalIdx}">
          <div class="plate-media" data-open="${globalIdx}" role="button" tabindex="0" aria-label="Open ${view.title} in full-screen lightbox">
            <img src="${view.src}" alt="${view.title}" loading="${isFeatured ? 'eager' : 'lazy'}" />
            <span class="plate-badge ${view.isOriginal ? 'is-original' : ''}">${view.badge}</span>
            <button type="button" class="plate-expand" data-open="${globalIdx}" aria-label="Inspect full size">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
                <path d="M9 4H4v5M15 4h5v5M20 15v5h-5M4 15v5h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
          <div class="plate-body">
            <div>
              <div class="plate-top">
                <span>Plate ${view.plate}</span>
                <span class="plate-specs">${view.resolution}</span>
              </div>
              <h3 class="plate-title">${view.title}</h3>
              <p class="plate-desc">${view.description}</p>
            </div>
            <div class="plate-foot">
              <span class="plate-file" title="${view.originalFile}">${view.originalFile}</span>
              <div class="plate-actions">
                <button type="button" class="text-link" data-open="${globalIdx}">Inspect</button>
                <a class="text-link" href="${view.src}" download="${view.originalFile}">Download</a>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  galleryGrid.querySelectorAll('[data-open]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      openLightbox(Number(el.dataset.open));
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(Number(el.dataset.open));
      }
    });
  });

  observeReveals();
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.filter = btn.dataset.filter;
    filterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderGallery();
  });
});

/* ---------- Render Pending Roadmap ---------- */
const roadmapGrid = document.getElementById('roadmapGrid');
roadmapGrid.innerHTML = PENDING_ANGLES.map(
  (item, idx) => `
    <article class="roadmap-card reveal">
      <div class="roadmap-top">
        <span class="roadmap-index">QUEUE · ${String(idx + 1).padStart(2, '0')}</span>
        <span class="status-pill">HTTP 503</span>
      </div>
      <h3>${item.title}</h3>
      <p>${item.note}</p>
    </article>
  `
).join('');

/* ---------- Render Archive Table ---------- */
const archiveBody = document.getElementById('archiveBody');
archiveBody.innerHTML = VIEWS.map(
  (view, idx) => `
    <tr>
      <td class="mono">${view.plate}</td>
      <td><strong>${view.title}</strong></td>
      <td class="mono">${view.originalFile}</td>
      <td class="mono">${view.resolution}</td>
      <td class="mono">${view.size}</td>
      <td class="col-action">
        <span class="row-actions">
          <button type="button" class="text-link" data-archive-open="${idx}">View</button>
          <a class="text-link" href="${view.src}" download="${view.originalFile}">JPG ↓</a>
        </span>
      </td>
    </tr>
  `
).join('');

archiveBody.querySelectorAll('[data-archive-open]').forEach((btn) => {
  btn.addEventListener('click', () => openLightbox(Number(btn.dataset.archiveOpen)));
});

/* ---------- Comparison Split Slider ---------- */
const compareStage = document.getElementById('compareStage');
const compareAfterWrap = document.getElementById('compareAfterWrap');
const compareHandle = document.getElementById('compareHandle');
const presetBtns = document.querySelectorAll('.preset-btn');

let isDragging = false;

function setSplit(pct) {
  const clamped = Math.max(2, Math.min(98, pct));
  state.split = clamped;
  compareAfterWrap.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
  compareHandle.style.left = `${clamped}%`;
  compareHandle.setAttribute('aria-valuenow', String(Math.round(clamped)));
  presetBtns.forEach((b) => {
    b.classList.toggle('active', Math.abs(Number(b.dataset.split) - clamped) < 4);
  });
}

function updateSplitFromPointer(clientX) {
  const rect = compareStage.getBoundingClientRect();
  const pct = ((clientX - rect.left) / rect.width) * 100;
  setSplit(pct);
}

compareStage.addEventListener('pointerdown', (e) => {
  isDragging = true;
  compareStage.setPointerCapture(e.pointerId);
  updateSplitFromPointer(e.clientX);
});

compareStage.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  updateSplitFromPointer(e.clientX);
});

compareStage.addEventListener('pointerup', () => {
  isDragging = false;
});

compareStage.addEventListener('pointercancel', () => {
  isDragging = false;
});

compareHandle.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') setSplit(state.split - 5);
  if (e.key === 'ArrowRight') setSplit(state.split + 5);
});

presetBtns.forEach((btn) => {
  btn.addEventListener('click', () => setSplit(Number(btn.dataset.split)));
});

/* ---------- Lightbox ---------- */
const lightbox = document.getElementById('lightbox');
const lbImage = document.getElementById('lbImage');
const lbFigure = document.getElementById('lbFigure');
const lbPlate = document.getElementById('lbPlate');
const lbTitle = document.getElementById('lbTitle');
const lbSub = document.getElementById('lbSub');
const lbDescription = document.getElementById('lbDescription');
const lbFilename = document.getElementById('lbFilename');
const lbDownloadBtn = document.getElementById('lbDownloadBtn');
const lbThumbs = document.getElementById('lbThumbs');
const lbZoomPlus = document.getElementById('lbZoomPlus');

function buildThumbs() {
  lbThumbs.innerHTML = VIEWS.map(
    (v, idx) => `
      <button type="button" class="lb-thumb" data-thumb="${idx}" aria-label="View ${v.title}">
        <img src="${v.src}" alt="" />
      </button>
    `
  ).join('');

  lbThumbs.querySelectorAll('.lb-thumb').forEach((btn) => {
    btn.addEventListener('click', () => showLightboxSlide(Number(btn.dataset.thumb)));
  });
}

function showLightboxSlide(index) {
  const total = VIEWS.length;
  state.lightboxIndex = (index + total) % total;
  const view = VIEWS[state.lightboxIndex];

  setZoom(false);
  lbImage.src = view.src;
  lbImage.alt = view.title;
  lbPlate.textContent = `${view.plate} / ${String(total).padStart(2, '0')}`;
  lbTitle.textContent = view.title;
  lbSub.textContent = `${view.subtitle} · ${view.resolution} · ${view.size}`;
  lbDescription.textContent = view.description;
  lbFilename.textContent = view.originalFile;
  lbDownloadBtn.href = view.src;
  lbDownloadBtn.download = view.originalFile;

  lbThumbs.querySelectorAll('.lb-thumb').forEach((btn, idx) => {
    btn.classList.toggle('active', idx === state.lightboxIndex);
  });
}

function openLightbox(index) {
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  showLightboxSlide(index);
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = '';
  setZoom(false);
}

function setZoom(next) {
  state.zoomed = next;
  lbFigure.classList.toggle('zoomed', next);
  lbZoomPlus.style.opacity = next ? '0' : '1';
}

document.getElementById('lbCloseBtn').addEventListener('click', closeLightbox);
document.getElementById('lbBackdrop').addEventListener('click', closeLightbox);
document.getElementById('lbPrevBtn').addEventListener('click', () => showLightboxSlide(state.lightboxIndex - 1));
document.getElementById('lbNextBtn').addEventListener('click', () => showLightboxSlide(state.lightboxIndex + 1));
document.getElementById('lbZoomBtn').addEventListener('click', () => setZoom(!state.zoomed));
lbImage.addEventListener('click', () => setZoom(!state.zoomed));

window.addEventListener('keydown', (e) => {
  if (lightbox.hidden) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showLightboxSlide(state.lightboxIndex - 1);
  if (e.key === 'ArrowRight') showLightboxSlide(state.lightboxIndex + 1);
});

/* ---------- Scroll Reveal Observer ---------- */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
);

function observeReveals() {
  document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => observer.observe(el));
}

/* ---------- Load Drive Animations Manifest ---------- */
async function loadAnimations() {
  const animGrid = document.getElementById('animationGrid');
  if (!animGrid) return;

  try {
    const res = await fetch('assets/animations/animations.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('No animation manifest yet');
    const items = await res.json();
    if (!Array.isArray(items) || items.length === 0) throw new Error('Empty manifest');

    animGrid.innerHTML = items.map((item, idx) => {
      const isGif = /\.gif$/i.test(item.file || '');
      const mediaHtml = isGif
        ? `<img src="assets/animations/${encodeURIComponent(item.file)}" alt="${item.title || item.file}" />`
        : `<video controls playsinline preload="metadata"${item.poster ? ` poster="${item.poster}"` : ''}>
             <source src="assets/animations/${encodeURIComponent(item.file)}" />
             Your browser does not support embedded video playback.
           </video>`;

      return `
        <article class="anim-card reveal is-visible">
          <div class="anim-media">${mediaHtml}</div>
          <div class="anim-body">
            <div>
              <h3 class="anim-title">${item.title || `Animation ${idx + 1}`}</h3>
              <span class="anim-meta">${item.file}${item.size ? ` · ${item.size}` : ''}${item.source ? ` · ${item.source}` : ''}</span>
            </div>
            <a class="text-link" href="assets/animations/${encodeURIComponent(item.file)}" download="${item.file}">Download ↓</a>
          </div>
        </article>
      `;
    }).join('');
  } catch {
    animGrid.innerHTML = `
      <div class="anim-empty">
        <div>
          <h3>Ready for Your Google Drive Animation</h3>
          <p>Run <strong>Step 1 (Mount Drive)</strong> and <strong>Step 3 (Attach Renders &amp; Animations)</strong> in the connected Colab notebook to automatically import your Drive animation (MP4 / WebM / MOV / GIF) right here.</p>
        </div>
        <span class="anim-empty-badge">Auto-Linked on Colab</span>
      </div>
    `;
  }
}

/* ---------- Initialize ---------- */
buildThumbs();
renderGallery();
loadAnimations();
setSplit(50);
observeReveals();

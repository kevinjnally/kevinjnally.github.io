/* =========================================================
   KEVIN J NALLY — SHARED INTERACTIVE SCRIPT
   Mobile nav · Contact sheets · Lightbox · Race Sheet · Copy
   ========================================================= */

(function () {
    'use strict';

    /* -------------------------------------------------------
       1. MOBILE NAVIGATION DRAWER
       ------------------------------------------------------- */
    const navToggle = document.querySelector('[data-nav-toggle]');
    const mobileDrawer = document.getElementById('mobile-drawer');

    if (navToggle && mobileDrawer) {
        const closeDrawer = () => {
            mobileDrawer.classList.remove('is-open');
            navToggle.setAttribute('aria-expanded', 'false');
            navToggle.textContent = 'Menu';
        };

        navToggle.addEventListener('click', () => {
            const isOpen = mobileDrawer.classList.toggle('is-open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
            navToggle.textContent = isOpen ? 'Close' : 'Menu';
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
                closeDrawer();
                navToggle.focus();
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 820 && mobileDrawer.classList.contains('is-open')) {
                closeDrawer();
            }
        });
    }

    /* -------------------------------------------------------
       2. FULLSCREEN DARKROOM LIGHTBOX
       ------------------------------------------------------- */
    let lightboxEl = null;
    let lbItems = [];
    let lbIndex = 0;
    let lbLastFocus = null;

    function ensureLightbox() {
        if (lightboxEl) return lightboxEl;

        lightboxEl = document.createElement('div');
        lightboxEl.className = 'lightbox';
        lightboxEl.setAttribute('role', 'dialog');
        lightboxEl.setAttribute('aria-modal', 'true');
        lightboxEl.setAttribute('aria-label', 'Image viewer');
        lightboxEl.hidden = true;

        lightboxEl.innerHTML = [
            '<div class="lightbox-top">',
            '  <span class="lightbox-counter" data-lb-counter>01 / 01</span>',
            '  <button type="button" class="lightbox-close" data-lb-close>Close (Esc)</button>',
            '</div>',
            '<div class="lightbox-stage" data-lb-stage>',
            '  <button type="button" class="lightbox-nav lightbox-nav--prev" data-lb-prev aria-label="Previous image">&larr;</button>',
            '  <div class="lightbox-img-wrap" data-lb-wrap><img src="" alt="" data-lb-img></div>',
            '  <button type="button" class="lightbox-nav lightbox-nav--next" data-lb-next aria-label="Next image">&rarr;</button>',
            '</div>',
            '<div class="lightbox-caption">',
            '  <p class="lightbox-title" data-lb-title></p>',
            '  <p class="lightbox-meta" data-lb-meta></p>',
            '</div>'
        ].join('');

        document.body.appendChild(lightboxEl);

        lightboxEl.querySelector('[data-lb-close]').addEventListener('click', closeLightbox);
        lightboxEl.querySelector('[data-lb-prev]').addEventListener('click', () => stepLightbox(-1));
        lightboxEl.querySelector('[data-lb-next]').addEventListener('click', () => stepLightbox(1));

        lightboxEl.addEventListener('click', (e) => {
            if (e.target === lightboxEl || e.target === lightboxEl.querySelector('[data-lb-stage]') || e.target === lightboxEl.querySelector('[data-lb-wrap]')) {
                closeLightbox();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (!lightboxEl || lightboxEl.hidden) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') stepLightbox(-1);
            if (e.key === 'ArrowRight') stepLightbox(1);
        });

        return lightboxEl;
    }

    function renderLightbox() {
        const el = ensureLightbox();
        const item = lbItems[lbIndex];
        if (!item) return;

        const img = el.querySelector('[data-lb-img]');
        const wrap = el.querySelector('[data-lb-wrap]');
        img.src = item.src;
        img.alt = item.alt || item.title || '';
        wrap.classList.toggle('is-light', Boolean(item.lightPlate));

        el.querySelector('[data-lb-title]').textContent = item.title || '';
        el.querySelector('[data-lb-meta]').textContent = item.meta || '';
        el.querySelector('[data-lb-counter]').textContent =
            String(lbIndex + 1).padStart(2, '0') + ' / ' + String(lbItems.length).padStart(2, '0');

        const showNav = lbItems.length > 1;
        el.querySelector('[data-lb-prev]').hidden = !showNav;
        el.querySelector('[data-lb-next]').hidden = !showNav;
    }

    function openLightbox(items, startIndex, triggerEl) {
        if (!items || !items.length) return;
        lbItems = items;
        lbIndex = Math.max(0, Math.min(startIndex || 0, items.length - 1));
        lbLastFocus = triggerEl || document.activeElement;

        const el = ensureLightbox();
        renderLightbox();
        el.hidden = false;
        requestAnimationFrame(() => el.classList.add('is-open'));
        document.body.style.overflow = 'hidden';
        el.querySelector('[data-lb-close]').focus();
    }

    function closeLightbox() {
        if (!lightboxEl || lightboxEl.hidden) return;
        lightboxEl.classList.remove('is-open');
        document.body.style.overflow = '';
        setTimeout(() => {
            if (lightboxEl) lightboxEl.hidden = true;
        }, 180);
        if (lbLastFocus && typeof lbLastFocus.focus === 'function') {
            lbLastFocus.focus();
        }
    }

    function stepLightbox(delta) {
        if (lbItems.length < 2) return;
        lbIndex = (lbIndex + delta + lbItems.length) % lbItems.length;
        renderLightbox();
    }

    function formatPhotoMeta(p) {
        const parts = [];
        if (p.location) parts.push(p.location);
        if (p.date) parts.push(p.date);
        if (p.camera) parts.push(p.camera);
        return parts.join(' · ');
    }

    /* Bind standalone [data-lightbox-src] triggers (case studies, race sheet) */
    function bindStandaloneLightboxes() {
        const triggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));
        if (!triggers.length) return;

        triggers.forEach((btn) => {
            const triggerOpen = () => {
                const groupName = btn.getAttribute('data-lightbox-group');
                let group = [btn];
                if (groupName) {
                    group = triggers.filter((t) => t.getAttribute('data-lightbox-group') === groupName);
                }
                const items = group.map((el) => ({
                    src: el.getAttribute('data-lightbox-src'),
                    title: el.getAttribute('data-lightbox-title') || '',
                    meta: el.getAttribute('data-lightbox-meta') || '',
                    alt: el.getAttribute('data-lightbox-alt') || el.getAttribute('data-lightbox-title') || '',
                    lightPlate: el.hasAttribute('data-lightbox-light')
                }));
                openLightbox(items, group.indexOf(btn), btn);
            };
            btn.addEventListener('click', triggerOpen);
            if (btn.tagName !== 'BUTTON' && btn.tagName !== 'A') {
                btn.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        triggerOpen();
                    }
                });
            }
        });
    }

    bindStandaloneLightboxes();

    /* -------------------------------------------------------
       3. PHOTOGRAPHY HUB COUNTS
       ------------------------------------------------------- */
    const countEls = document.querySelectorAll('[data-category-count]');
    if (countEls.length && Array.isArray(window.PHOTOS)) {
        countEls.forEach((el) => {
            const slug = el.getAttribute('data-category-count');
            const total = window.PHOTOS.filter((p) => p.categories.includes(slug)).length;
            el.textContent = String(total).padStart(2, '0') + (total === 1 ? ' frame' : ' frames');
        });
    }

    /* -------------------------------------------------------
       4. HOMEPAGE SELECTED CONTACT SHEET STRIP (6 FRAMES)
       ------------------------------------------------------- */
    const previewContainer = document.querySelector('[data-photo-preview]');
    if (previewContainer && Array.isArray(window.PHOTOS)) {
        const picks = window.PHOTOS.filter((p) => p.featured).slice(0, 6);
        const lbSet = picks.map((p) => ({
            src: p.src,
            title: p.title,
            meta: formatPhotoMeta(p),
            alt: p.alt
        }));

        previewContainer.innerHTML = '';
        picks.forEach((p, idx) => {
            const fig = document.createElement('figure');
            fig.className = 'sheet-frame';

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'sheet-trigger';
            btn.setAttribute('aria-label', 'Open ' + p.title);
            btn.innerHTML =
                '<div class="sheet-well sheet-well--square">' +
                '  <img src="' + p.src + '" alt="' + escapeAttr(p.alt || p.title) + '" loading="lazy">' +
                '</div>';
            btn.addEventListener('click', () => openLightbox(lbSet, idx, btn));

            const meta = document.createElement('figcaption');
            meta.className = 'sheet-meta';
            meta.innerHTML =
                '<span class="sheet-frame-num">' + String(idx + 1).padStart(2, '0') + '</span>' +
                '<span class="sheet-frame-title">' + escapeHtml(p.title) + '</span>';

            fig.appendChild(btn);
            fig.appendChild(meta);
            previewContainer.appendChild(fig);
        });
    }

    /* -------------------------------------------------------
       5. CONTACT SHEET PAGES (TRIPS / MOUNTAINEERING / STREET / ARCHITECTURE)
       ------------------------------------------------------- */
    const sheetRoot = document.querySelector('[data-contact-sheet]');
    if (sheetRoot && Array.isArray(window.PHOTOS)) {
        const category = sheetRoot.getAttribute('data-contact-sheet');
        const groupedByTrip = sheetRoot.hasAttribute('data-group-trips');
        const filterBtns = Array.from(document.querySelectorAll('[data-camera-filter]'));
        const countDisplay = document.querySelector('[data-sheet-count]');
        let activeCamera = 'all';

        function buildFrameCard(photo, displayNum, lbSet, lbIdx) {
            const fig = document.createElement('figure');
            fig.className = 'sheet-frame';

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'sheet-trigger';
            btn.setAttribute('aria-label', 'Inspect ' + photo.title);
            btn.innerHTML =
                '<div class="sheet-well">' +
                '  <img src="' + photo.src + '" alt="' + escapeAttr(photo.alt || photo.title) + '" loading="lazy">' +
                '</div>';
            btn.addEventListener('click', () => openLightbox(lbSet, lbIdx, btn));

            const meta = document.createElement('figcaption');
            meta.className = 'sheet-meta';
            meta.innerHTML =
                '<span class="sheet-frame-num">' + displayNum + '</span>' +
                '<span class="sheet-frame-title">' + escapeHtml(photo.title) + '</span>';

            fig.appendChild(btn);
            fig.appendChild(meta);

            const subParts = [];
            if (photo.location && !groupedByTrip) subParts.push(photo.location);
            if (photo.camera) subParts.push(photo.camera);
            if (subParts.length) {
                const cam = document.createElement('p');
                cam.className = 'sheet-frame-cam';
                cam.textContent = subParts.join(' · ');
                fig.appendChild(cam);
            }

            return fig;
        }

        function matchesCamera(photo) {
            if (activeCamera === 'all') return true;
            if (activeCamera === 'unspecified') return !photo.camera;
            return photo.camera === activeCamera;
        }

        function renderSheet() {
            const basePhotos = window.PHOTOS.filter((p) => p.categories.includes(category));
            const filtered = basePhotos.filter(matchesCamera);

            if (countDisplay) {
                countDisplay.textContent =
                    String(filtered.length).padStart(2, '0') +
                    (filtered.length === 1 ? ' frame shown' : ' frames shown');
            }

            sheetRoot.innerHTML = '';

            if (!filtered.length) {
                const empty = document.createElement('div');
                empty.className = 'empty-state';
                empty.innerHTML =
                    '<p>No frames match this camera filter in this contact sheet.</p>' +
                    '<button type="button" class="btn btn--ghost" data-reset-camera>Show all frames</button>';
                empty.querySelector('[data-reset-camera]').addEventListener('click', () => {
                    activeCamera = 'all';
                    syncCameraButtons();
                    renderSheet();
                });
                sheetRoot.appendChild(empty);
                return;
            }

            const globalLbSet = filtered.map((p) => ({
                src: p.src,
                title: p.title,
                meta: formatPhotoMeta(p),
                alt: p.alt
            }));

            if (groupedByTrip && Array.isArray(window.TRIP_GROUPS)) {
                let globalIdx = 0;
                window.TRIP_GROUPS.forEach((group) => {
                    const groupPhotos = filtered.filter((p) => p.trip === group.id);
                    if (!groupPhotos.length) return;

                    const section = document.createElement('section');
                    section.className = 'contact-sheet-group';
                    section.id = group.id;

                    const header = document.createElement('div');
                    header.className = 'sheet-header';
                    header.innerHTML =
                        '<div>' +
                        '  <h2 class="sheet-title">' + escapeHtml(group.title) + '</h2>' +
                        '  <p class="sheet-note">' + escapeHtml(group.note) + '</p>' +
                        '</div>' +
                        '<span class="filter-count">' + escapeHtml(group.meta) + ' · ' + String(groupPhotos.length).padStart(2, '0') + ' frames</span>';

                    const grid = document.createElement('div');
                    grid.className = 'sheet-grid';

                    groupPhotos.forEach((p, idx) => {
                        const num = String(idx + 1).padStart(2, '0') + 'A';
                        grid.appendChild(buildFrameCard(p, num, globalLbSet, globalIdx));
                        globalIdx += 1;
                    });

                    section.appendChild(header);
                    section.appendChild(grid);
                    sheetRoot.appendChild(section);
                });
            } else {
                const grid = document.createElement('div');
                grid.className = 'sheet-grid';
                filtered.forEach((p, idx) => {
                    const num = String(idx + 1).padStart(2, '0');
                    grid.appendChild(buildFrameCard(p, num, globalLbSet, idx));
                });
                sheetRoot.appendChild(grid);
            }
        }

        function syncCameraButtons() {
            filterBtns.forEach((b) => {
                const isActive = b.getAttribute('data-camera-filter') === activeCamera;
                b.classList.toggle('is-active', isActive);
                b.setAttribute('aria-pressed', String(isActive));
            });
        }

        filterBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                activeCamera = btn.getAttribute('data-camera-filter');
                syncCameraButtons();
                renderSheet();
            });
        });

        renderSheet();
    }

    /* -------------------------------------------------------
       6. RACE SHEET FILTER & SORT
       ------------------------------------------------------- */
    const raceBody = document.getElementById('race-log-body');
    if (raceBody) {
        const discBtns = Array.from(document.querySelectorAll('[data-discipline-filter]'));
        const sortSelect = document.getElementById('race-sort');
        const raceCount = document.querySelector('[data-race-count]');
        const emptyRow = document.getElementById('race-empty-row');
        let activeDiscipline = 'all';

        function applyRaceFilter() {
            const rows = Array.from(raceBody.querySelectorAll('tr[data-date]'));
            const dir = sortSelect ? sortSelect.value : 'newest';

            rows.sort((a, b) => {
                const da = a.getAttribute('data-date') || '';
                const db = b.getAttribute('data-date') || '';
                return dir === 'oldest' ? da.localeCompare(db) : db.localeCompare(da);
            });

            let shown = 0;
            rows.forEach((row) => {
                raceBody.appendChild(row);
                const matches = activeDiscipline === 'all' || row.getAttribute('data-discipline') === activeDiscipline;
                row.hidden = !matches;
                if (matches) shown += 1;
            });

            if (emptyRow) {
                raceBody.appendChild(emptyRow);
                emptyRow.hidden = shown > 0;
            }

            if (raceCount) {
                raceCount.textContent = String(shown).padStart(2, '0') + (shown === 1 ? ' entry' : ' entries');
            }
        }

        discBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                activeDiscipline = btn.getAttribute('data-discipline-filter');
                discBtns.forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle('is-active', active);
                    b.setAttribute('aria-pressed', String(active));
                });
                applyRaceFilter();
            });
        });

        if (sortSelect) {
            sortSelect.addEventListener('change', applyRaceFilter);
        }

        applyRaceFilter();
    }

    /* -------------------------------------------------------
       7. COPY EMAIL BUTTON
       ------------------------------------------------------- */
    const copyBtns = document.querySelectorAll('[data-copy-text]');
    copyBtns.forEach((btn) => {
        btn.addEventListener('click', async () => {
            const value = btn.getAttribute('data-copy-text') || '';
            const originalLabel = btn.textContent;
            try {
                await navigator.clipboard.writeText(value);
            } catch {
                const temp = document.createElement('textarea');
                temp.value = value;
                temp.style.position = 'fixed';
                temp.style.opacity = '0';
                document.body.appendChild(temp);
                temp.select();
                document.execCommand('copy');
                document.body.removeChild(temp);
            }
            btn.textContent = 'Copied';
            btn.classList.add('is-copied');
            setTimeout(() => {
                btn.textContent = originalLabel;
                btn.classList.remove('is-copied');
            }, 1800);
        });
    });

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function escapeAttr(str) {
        return escapeHtml(str).replace(/'/g, '&#39;');
    }
})();

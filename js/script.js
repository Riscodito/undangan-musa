/* =========================================================
   Undangan Pernikahan — Tema "Burgundy & Forest Sage"
   Mochammad Musa & Dafina Lulu Hafilah
   Logika tampilan. Data dapat diubah di js/data.js
   ========================================================= */
(function () {
  'use strict';

  const DATA = typeof INVITATION_DATA !== 'undefined' ? INVITATION_DATA : null;
  if (!DATA) {
    console.error('INVITATION_DATA tidak ditemukan. Pastikan js/data.js dimuat sebelum js/script.js.');
    return;
  }

  /* ---------- Helper DOM ---------- */
  const $ = (selector, ctx = document) => ctx.querySelector(selector);
  const $$ = (selector, ctx = document) => Array.from(ctx.querySelectorAll(selector));
  const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
  const escapeHtml = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  /* ---------- Helper tanggal ---------- */
  const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

  const pad = (n) => String(n).padStart(2, '0');
  const toDate = (value) => (value instanceof Date ? value : new Date(value));

  /* Ambil komponen jam-dinding dari string ISO (tanpa terpengaruh zona waktu perangkat) */
  function wallClock(value) {
    const match = String(value).match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
    if (!match) {
      const d = toDate(value);
      return { y: d.getFullYear(), mo: d.getMonth(), d: d.getDate(), h: d.getHours(), mi: d.getMinutes(), dow: d.getDay() };
    }
    const y = +match[1];
    const mo = +match[2] - 1;
    const d = +match[3];
    return {
      y, mo, d,
      h: +match[4],
      mi: +match[5],
      dow: new Date(Date.UTC(y, mo, d)).getUTCDay()
    };
  }

  const formatLong = (value) => {
    const p = wallClock(value);
    return `${HARI[p.dow]}, ${p.d} ${BULAN[p.mo]} ${p.y}`;
  };
  const formatShort = (value) => {
    const p = wallClock(value);
    return `${pad(p.d)} . ${pad(p.mo + 1)} . ${p.y}`;
  };
  const formatTime = (value) => {
    const p = wallClock(value);
    return `${pad(p.h)}.${pad(p.mi)}`;
  };
  const timeRange = (ev) => {
    const tz = DATA.timezone || 'WIB';
    return ev.end ? `${formatTime(ev.date)} – ${formatTime(ev.end)} ${tz}` : `${formatTime(ev.date)} ${tz}`;
  };

  /* ---------- Nama tamu dari parameter URL (?to=Nama) ---------- */
  function getGuestName() {
    let raw = '';
    try {
      const params = new URLSearchParams(window.location.search);
      raw = params.get('to') || params.get('kepada') || '';
    } catch (err) { raw = ''; }
    try { raw = decodeURIComponent(raw); } catch (err) { /* biarkan nilai apa adanya */ }
    raw = raw.replace(/\s+/g, ' ').trim().slice(0, 80);
    return raw || (DATA.cover && DATA.cover.defaultGuest) || 'Tamu Undangan';
  }

  /* ---------- Isi teks & gambar statis dari data.js ---------- */
  function bindStaticText() {
    const dateLong = formatLong(DATA.akad.date);
    const map = {
      'groom.name': DATA.groom.name,
      'groom.nickname': DATA.groom.nickname || DATA.groom.name,
      'bride.name': DATA.bride.name,
      'bride.nickname': DATA.bride.nickname || DATA.bride.name,
      'quote.arabic': DATA.quote.arabic,
      'quote.translation': DATA.quote.translation,
      'quote.source': DATA.quote.source,
      'dateLong': dateLong,
      'dateCover': formatShort(DATA.akad.date)
    };
    $$('[data-bind]').forEach((el) => {
      const value = map[el.getAttribute('data-bind')];
      if (value != null) el.textContent = value;
    });

    const nickA = DATA.groom.nickname || DATA.groom.name;
    const nickB = DATA.bride.nickname || DATA.bride.name;
    document.title = `The Wedding of ${nickA} & ${nickB}`;

    const guestEl = $('#guestName');
    if (guestEl) guestEl.textContent = getGuestName();

    const coverPhoto = $('#coverPhoto');
    if (coverPhoto && DATA.opening && DATA.opening.photo) {
      coverPhoto.src = DATA.opening.photo;
      coverPhoto.alt = `${DATA.groom.name} dan ${DATA.bride.name}`;
    }
    const closingBg = $('#closingBg');
    if (closingBg && DATA.closing && DATA.closing.photo) closingBg.style.backgroundImage = `url("${DATA.closing.photo}")`;
  }

  /* ---------- Mempelai ---------- */
  function renderCouple() {
    const wrap = $('#coupleCards');
    if (!wrap) return;

    const card = (p, delay) => `
      <article class="couple-card reveal" style="transition-delay:${delay}ms">
        <div class="couple-card__photo">
          <figure class="oval">
            <img src="${escapeHtml(p.photo)}" alt="Foto ${escapeHtml(p.name)}" width="1080" height="1620" loading="lazy" decoding="async" />
          </figure>
          <svg class="floral couple-card__sprig" aria-hidden="true"><use href="#fl-sprig"></use></svg>
        </div>
        <h3 class="couple-card__name">${escapeHtml(p.name)}</h3>
        <p class="couple-card__role">${escapeHtml(p.role || '')}</p>
        <p class="couple-card__parents">${escapeHtml(p.parents || '')}</p>
        <div class="divider divider--sm" aria-hidden="true"><span></span><svg class="floral"><use href="#fl-heart"></use></svg><span></span></div>
        <p class="couple-card__address">${icon('pin')}<span>${escapeHtml(p.address || '')}</span></p>
        ${p.instagram ? `<a class="couple-card__ig" href="${escapeHtml(p.instagram)}" target="_blank" rel="noopener">${icon('instagram')}${escapeHtml(p.instagramLabel || 'Instagram')}</a>` : ''}
      </article>`;

    wrap.innerHTML =
      card(DATA.groom, 0) +
      '<div class="couple__amp reveal" aria-hidden="true" style="transition-delay:100ms"><span class="couple__amp-script">&amp;</span><svg class="floral" aria-hidden="true"><use href="#fl-rose"></use></svg></div>' +
      card(DATA.bride, 200);
  }

  /* ---------- Kisah kami (back story) ---------- */
  function renderStory() {
    const section = $('#kisah');
    const wrap = $('#storyGrid');
    if (!section || !wrap) return;

    const story = DATA.story || {};
    const columns = (Array.isArray(story.columns) ? story.columns : [])
      .map((column) => {
        if (!column || typeof column !== 'object') return null;
        const paragraphs = (Array.isArray(column.paragraphs) ? column.paragraphs : [column.paragraphs])
          .map((text) => String(text == null ? '' : text).trim())
          .filter(Boolean);
        if (!paragraphs.length) return null;
        return {
          title: String(column.title == null ? '' : column.title).trim(),
          paragraphs
        };
      })
      .filter(Boolean);
    if (!columns.length) {
      section.hidden = true;
      return;
    }

    wrap.innerHTML = columns.map((column, i) => `
      <li class="story-col reveal" style="transition-delay:${Math.min(i, 5) * 90}ms">
        <span class="story-col__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
        ${column.title ? `<h3 class="story-col__title">${escapeHtml(column.title)}</h3>` : ''}
        <span class="story-col__rule" aria-hidden="true"><svg class="floral"><use href="#fl-heart"></use></svg></span>
        <div class="story-col__body">${column.paragraphs.map((text) => `<p>${escapeHtml(text)}</p>`).join('')}</div>
      </li>`).join('');
    section.hidden = false;
  }

  /* ---------- Jadwal acara ---------- */
  function googleCalendarUrl(ev) {
    const start = toDate(ev.date);
    const end = toDate(ev.end || ev.date);
    const stamp = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: `${ev.title} — ${DATA.groom.name} & ${DATA.bride.name}`,
      dates: `${stamp(start)}/${stamp(end)}`,
      details: `Undangan pernikahan ${DATA.groom.name} & ${DATA.bride.name}`,
      location: `${ev.venue}, ${ev.address}`
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  function renderEvents() {
    const wrap = $('#eventCards');
    if (!wrap) return;

    const events = [DATA.akad, DATA.resepsi].filter(Boolean);
    wrap.innerHTML = events.map((ev, i) => `
      <article class="event event--alt-${i} reveal" style="transition-delay:${i * 120}ms">
        <div class="event__band">
          <svg class="floral event__flower" aria-hidden="true"><use href="#fl-rose"></use></svg>
          <h3 class="event__title">${escapeHtml(ev.title)}</h3>
          <p class="event__band-date">${escapeHtml(formatLong(ev.date))}</p>
        </div>
        <div class="event__body">
          <p class="event__time">${icon('clock')}${escapeHtml(timeRange(ev))}</p>
          <div class="event__divider" aria-hidden="true"><span></span><svg class="floral"><use href="#fl-heart"></use></svg><span></span></div>
          <p class="event__venue">${escapeHtml(ev.venue || '')}</p>
          <p class="event__address">${escapeHtml(ev.address || '')}</p>
          <div class="event__actions">
            <a class="btn btn--burgundy btn--sm" href="${escapeHtml(ev.mapsUrl || '#')}" target="_blank" rel="noopener">${icon('pin')}Buka Maps</a>
            <a class="btn btn--outline-sage btn--sm" href="${escapeHtml(googleCalendarUrl(ev))}" target="_blank" rel="noopener">${icon('calendar')}Simpan Tanggal</a>
          </div>
        </div>
      </article>`).join('');
  }

  /* ---------- Hitung mundur ---------- */
  function initCountdown() {
    const root = $('#countdown');
    if (!root) return;

    const target = toDate(DATA.akad.date).getTime();
    const fields = {
      days: $('[data-cd="days"]', root),
      hours: $('[data-cd="hours"]', root),
      minutes: $('[data-cd="minutes"]', root),
      seconds: $('[data-cd="seconds"]', root)
    };
    const note = $('#countdownNote');
    let finished = false;

    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      if (fields.days) fields.days.textContent = pad(Math.floor(diff / 86400000));
      if (fields.hours) fields.hours.textContent = pad(Math.floor(diff / 3600000) % 24);
      if (fields.minutes) fields.minutes.textContent = pad(Math.floor(diff / 60000) % 60);
      if (fields.seconds) fields.seconds.textContent = pad(Math.floor(diff / 1000) % 60);
      if (diff === 0 && !finished) {
        finished = true;
        if (note) note.textContent = 'Hari bahagia telah tiba';
      }
    };

    tick();
    setInterval(tick, 1000);
  }

  /* ---------- Galeri (polaroid) & lightbox ---------- */
  let galleryItems = [];
  const TILTS = ['-2deg', '1.8deg', '-1.4deg', '2.2deg', '-1.7deg', '1.5deg'];

  function renderGallery() {
    const wrap = $('#gallery');
    if (!wrap) return;
    galleryItems = Array.isArray(DATA.gallery) ? DATA.gallery : [];
    wrap.innerHTML = galleryItems.map((g, i) => `
      <button class="polaroid reveal" type="button" data-index="${i}"
        style="--ratio:${escapeHtml(g.ratio || '3 / 4')};--tilt:${TILTS[i % TILTS.length]};transition-delay:${(i % 3) * 90}ms"
        aria-label="Perbesar foto ${i + 1}: ${escapeHtml(g.alt || 'Galeri')}">
        <span class="polaroid__photo">
          <img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.alt || 'Foto galeri')}" loading="lazy" decoding="async" style="object-position:${escapeHtml(g.pos || '50% 40%')}" />
        </span>
        <span class="polaroid__caption" aria-hidden="true">${escapeHtml(g.alt || 'Momen Bahagia')}</span>
      </button>`).join('');
  }

  const lightbox = {
    root: null, img: null, caption: null, closeBtn: null, index: 0, lastFocus: null,

    init() {
      this.root = $('#lightbox');
      this.img = $('#lightboxImg');
      this.caption = $('#lightboxCaption');
      this.closeBtn = $('#lightboxClose');
      if (!this.root) return;

      const gallery = $('#gallery');
      if (gallery) {
        gallery.addEventListener('click', (e) => {
          const btn = e.target.closest('.polaroid');
          if (btn) this.open(Number(btn.dataset.index) || 0);
        });
      }

      this.closeBtn.addEventListener('click', () => this.close());
      $('#lightboxPrev').addEventListener('click', () => this.step(-1));
      $('#lightboxNext').addEventListener('click', () => this.step(1));
      this.root.addEventListener('click', (e) => { if (e.target === this.root) this.close(); });

      document.addEventListener('keydown', (e) => {
        if (!this.root.classList.contains('is-open')) return;
        if (e.key === 'Escape') this.close();
        else if (e.key === 'ArrowLeft') this.step(-1);
        else if (e.key === 'ArrowRight') this.step(1);
      });

      // Geser (swipe) untuk HP
      let startX = 0;
      let startY = 0;
      this.root.addEventListener('touchstart', (e) => {
        startX = e.changedTouches[0].clientX;
        startY = e.changedTouches[0].clientY;
      }, { passive: true });
      this.root.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) this.step(dx < 0 ? 1 : -1);
      }, { passive: true });
    },

    preload(i) {
      const g = galleryItems[(i + galleryItems.length) % galleryItems.length];
      if (g) { const im = new Image(); im.src = g.src; }
    },

    update() {
      const g = galleryItems[this.index];
      if (!g) return;
      this.img.src = g.src;
      this.img.alt = g.alt || 'Foto galeri';
      this.caption.textContent = `${this.index + 1} / ${galleryItems.length} — ${g.alt || ''}`;
      this.preload(this.index + 1);
      this.preload(this.index - 1);
    },

    open(i) {
      if (!this.root || !galleryItems.length) return;
      this.index = ((i % galleryItems.length) + galleryItems.length) % galleryItems.length;
      this.lastFocus = document.activeElement;
      this.update();
      this.root.classList.add('is-open');
      this.root.setAttribute('aria-hidden', 'false');
      document.body.classList.add('locked');
      this.closeBtn.focus({ preventScroll: true });
    },

    close() {
      this.root.classList.remove('is-open');
      this.root.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('locked');
      if (this.lastFocus && typeof this.lastFocus.focus === 'function') {
        this.lastFocus.focus({ preventScroll: true });
      }
    },

    step(dir) {
      if (!galleryItems.length) return;
      this.index = (this.index + dir + galleryItems.length) % galleryItems.length;
      this.update();
    }
  };

  /* ---------- Notifikasi ringan ---------- */
  let toastTimer = null;
  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }

  /* ---------- Ucapan & RSVP ---------- */
  const STORAGE_KEY = 'undangan_musa_dafina_wishes';

  function loadLocalWishes() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) { return []; }
  }

  function saveLocalWish(wish) {
    try {
      const list = loadLocalWishes();
      list.unshift(wish);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 30)));
    } catch (err) { /* penyimpanan lokal tidak tersedia — abaikan */ }
  }

  function renderWishes() {
    const list = $('#wishesList');
    if (!list) return;
    const all = [...loadLocalWishes(), ...(Array.isArray(DATA.wishes) ? DATA.wishes : [])];
    const count = $('#wishesCount');
    if (count) count.textContent = `${all.length} Ucapan`;

    if (!all.length) {
      list.innerHTML = '<li class="wish__text">Belum ada ucapan. Jadilah yang pertama memberikan doa terbaik!</li>';
      return;
    }

    list.innerHTML = all.map((w) => {
      const initial = (String(w.name || '?').trim().charAt(0) || '?').toUpperCase();
      const badgeClass = w.attendance === 'Hadir'
        ? 'wish__badge wish__badge--yes'
        : w.attendance === 'Tidak Hadir'
          ? 'wish__badge wish__badge--no'
          : 'wish__badge';
      return `
        <li class="wish">
          <span class="wish__avatar" aria-hidden="true">${escapeHtml(initial)}</span>
          <div class="wish__body">
            <div class="wish__head">
              <span class="wish__name">${escapeHtml(w.name || 'Tamu')}</span>
              ${w.attendance ? `<span class="${badgeClass}">${escapeHtml(w.attendance)}</span>` : ''}
            </div>
            <p class="wish__text">${escapeHtml(w.message || '')}</p>
          </div>
        </li>`;
    }).join('');
  }

  function initRsvp() {
    const form = $('#rsvpForm');
    if (!form) return;
    const errorEl = $('#rsvpError');
    const guestsSelect = form.elements.guests;

    $$('input[name="attendance"]', form).forEach((radio) => {
      radio.addEventListener('change', () => {
        const checked = form.querySelector('input[name="attendance"]:checked');
        guestsSelect.disabled = !!checked && checked.value === 'Tidak Hadir';
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get('name') || '').trim();
      const attendance = String(fd.get('attendance') || '');
      const guests = String(fd.get('guests') || '1');
      const message = String(fd.get('message') || '').trim();

      const fail = (msg) => {
        errorEl.textContent = msg;
        errorEl.hidden = false;
      };

      if (!name) return fail('Mohon isi nama Anda.');
      if (!attendance) return fail('Mohon pilih konfirmasi kehadiran.');
      if (!message) return fail('Mohon tuliskan ucapan dan doa.');
      errorEl.hidden = true;

      saveLocalWish({ name, attendance, guestCount: Number(guests), message });
      renderWishes();

      const lines = [
        '*RSVP Undangan Pernikahan*',
        `${DATA.groom.nickname || DATA.groom.name} & ${DATA.bride.nickname || DATA.bride.name}`,
        '',
        `Nama: ${name}`,
        `Kehadiran: ${attendance}`,
        attendance === 'Hadir' ? `Jumlah Tamu: ${guests} orang` : '',
        `Ucapan: ${message}`
      ].filter((line) => line !== '');

      const waNumber = String(DATA.whatsapp || '').replace(/\D/g, '');
      const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(url, '_blank', 'noopener');

      form.reset();
      guestsSelect.disabled = false;
      showToast('Terima kasih! RSVP Anda siap dikirim melalui WhatsApp.');
    });
  }

  /* ---------- Amplop digital ---------- */
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) { /* lanjut ke cara cadangan */ }

    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (err) { return false; }
  }

  function renderBanks() {
    const wrap = $('#bankCards');
    if (!wrap) return;

    wrap.innerHTML = (DATA.banks || []).map((b, i) => `
      <article class="bank reveal" style="transition-delay:${i * 110}ms">
        <p class="bank__type">${escapeHtml(b.type || 'Bank')}</p>
        <h3 class="bank__name">${escapeHtml(b.name)}</h3>
        <p class="bank__number">${escapeHtml(b.number)}</p>
        <p class="bank__holder">a.n. ${escapeHtml(b.holder || '')}</p>
        <button class="btn btn--burgundy btn--sm" type="button" data-copy="${escapeHtml(b.number)}">${icon('copy')}<span>Salin Nomor</span></button>
      </article>`).join('');

    wrap.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-copy]');
      if (!btn) return;
      const ok = await copyText(btn.dataset.copy);
      if (!ok) { showToast('Gagal menyalin. Silakan salin nomor secara manual.'); return; }
      showToast('Nomor berhasil disalin');
      const label = $('span', btn);
      if (label) {
        label.textContent = 'Tersalin';
        setTimeout(() => { label.textContent = 'Salin Nomor'; }, 1800);
      }
    });

    if (DATA.qrisImage) {
      const qrisWrap = $('#qrisWrap');
      const qrisImg = $('#qrisImg');
      if (qrisWrap && qrisImg) {
        qrisImg.src = DATA.qrisImage;
        qrisWrap.hidden = false;
        qrisWrap.classList.add('reveal');
      }
    }

    const confirmBtn = $('#confirmTransfer');
    const waNumber = String(DATA.whatsapp || '').replace(/\D/g, '');
    if (confirmBtn) {
      const text = `Assalamu'alaikum, saya ingin mengonfirmasi transfer untuk pernikahan ${DATA.groom.nickname || DATA.groom.name} & ${DATA.bride.nickname || DATA.bride.name}. Berikut bukti transfernya:`;
      confirmBtn.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
    }
  }

  /* ---------- Cover, musik & animasi ---------- */
  function fadeAudio(audio, from, to, duration) {
    const start = performance.now();
    const step = (now) => {
      if (audio.paused) return;
      const t = Math.min(1, (now - start) / duration);
      const v = from + (to - from) * t;
      audio.volume = Math.max(0, Math.min(1, v));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function initCover() {
    const cover = $('#cover');
    const openBtn = $('#openInvitation');
    const audio = $('#bgm');
    const musicBtn = $('#musicBtn');
    if (!cover || !openBtn) return;

    const targetVolume = Math.min(1, Math.max(0, Number(DATA.musicVolume) || 0.7));

    const syncMusicBtn = () => {
      if (!audio || !musicBtn) return;
      const playing = !audio.paused && !audio.ended;
      musicBtn.classList.toggle('is-playing', playing);
      musicBtn.setAttribute('aria-pressed', String(playing));
      musicBtn.setAttribute('aria-label', playing ? 'Jeda musik' : 'Putar musik');
    };

    if (audio && musicBtn) {
      musicBtn.addEventListener('click', () => {
        if (audio.paused) {
          audio.volume = targetVolume;
          const p = audio.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } else {
          audio.pause();
        }
      });
      audio.addEventListener('play', syncMusicBtn);
      audio.addEventListener('pause', syncMusicBtn);
      audio.addEventListener('error', () => {
        musicBtn.classList.remove('is-visible', 'is-playing');
        musicBtn.hidden = true;
      });
    }

    const open = () => {
      document.body.classList.remove('locked');
      cover.classList.add('is-hidden');
      cover.setAttribute('aria-hidden', 'true');
      if ('inert' in cover) cover.inert = true;
      window.scrollTo(0, 0);
      setTimeout(() => { cover.style.display = 'none'; }, 950);

      const main = $('#undangan');
      if (main) {
        main.setAttribute('tabindex', '-1');
        main.focus({ preventScroll: true });
      }

      if (audio) {
        audio.volume = targetVolume;
        const p = audio.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            audio.volume = 0;
            fadeAudio(audio, 0, targetVolume, 1400);
          }).catch(() => { audio.volume = targetVolume; });
        }
      }

      if (musicBtn) {
        musicBtn.hidden = false;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => musicBtn.classList.add('is-visible'));
        });
      }
    };

    openBtn.addEventListener('click', open);
  }

  function initReveal() {
    const items = $$('.reveal');
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!('IntersectionObserver' in window) || reduce) {
      items.forEach((el) => el.classList.add('in'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    items.forEach((el) => observer.observe(el));
  }

  /* ---------- Jalankan ---------- */
  function init() {
    bindStaticText();
    renderCouple();
    renderStory();
    renderEvents();
    renderGallery();
    renderBanks();
    renderWishes();
    initRsvp();
    initCountdown();
    lightbox.init();
    initCover();
    initReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

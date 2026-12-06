// UGPreneurs Self-Contained Interactive Script (100% working on both file:// and http://)
(() => {
  const DIVISI_DATA = {
    edukasi: {
      title: 'Profil Divisi Edukasi & Pelatihan',
      koord: 'Gifari Aisy Afton (1 Koord + 5 Pengurus)',
      foto: 'assets/images/koord-edukasi-gifari.png',
      fungsi: 'Merancang dan melaksanakan program pelatihan untuk meningkatkan kompetensi wirausaha anggota.',
      subtim: 'Kurikulum & Materi (BMC, pitching, digital marketing) dan Hubungan Narasumber.',
      program: 'Skill Growth Camp (3 minggu), KBM & Workshop, serta GBIC.'
    },
    inkubasi: {
      title: 'Profil Divisi Inkubasi Bisnis',
      koord: 'Elsa Dyah Anggraini (1 Koord + 6 Pengurus)',
      foto: 'assets/images/koord-inkubasi-elsa.png',
      fungsi: 'Mendampingi ide bisnis anggota hingga tahap prototipe atau produk nyata.',
      subtim: 'Mentorship peer-to-peer/praktisi dan Akses Pendanaan kompetisi serta hibah.',
      program: 'Kelompok Mentoring Bisnis (KMB 3 sampai 4 bulan), Ekosistem Wirausaha Gunadarma, P2MW.'
    },
    bisnis: {
      title: 'Profil Divisi Bisnis & Kemitraan',
      koord: 'Refin AdiPutra (1 Koord + 6 Pengurus)',
      foto: 'assets/images/koord-bisnis-refin.jpg',
      fungsi: 'Mengelola unit bisnis internal dan menjalin kemitraan strategis dengan pihak eksternal.',
      subtim: 'Partnership & Kerja Sama (brand, UMKM, startup) dan Unit Bisnis Internal.',
      program: 'Brand Collaboration, UMKM Engagement, Merchandise UGP, Sponsorship Hunting.'
    },
    media: {
      title: 'Profil Divisi Engagement & Media',
      koord: 'Annisa Nur Fadilah MistriaNingrum (1 Koord + 4 Pengurus)',
      foto: 'assets/images/koord-media-annisa.jpg',
      fungsi: 'Meningkatkan engagement anggota dan publik melalui konten kreatif dan komunikasi.',
      subtim: 'Konten & Kreatif, Media & Humas, serta Event Engagement.',
      program: 'Social Media Campaign (IG, LinkedIn), Sharing Session, Entrepreneur Talk.'
    },
    region: {
      title: 'Profil Divisi Region',
      koord: 'Nur Halizah (1 Koord + 6 Pengurus)',
      foto: 'assets/images/koord-region-halizah.jpg',
      fungsi: 'Mengkoordinasikan anggota berdasarkan 7 wilayah kampus Gunadarma agar aktif dan solid.',
      subtim: 'Regional Leader per wilayah dan tim Regional Engagement lokal.',
      program: 'Regional Meetup, Regional Reporting, dan Regional Workshop atau Event.'
    }
  };

  const GALLERY_DATA = [
    {
      num: '01 / 05',
      title: 'Coaching Clinic P2MW 2025',
      desc: 'Pendampingan penyusunan proposal serta validasi model bisnis untuk seleksi hibah kewirausahaan nasional.',
      img: 'assets/images/coaching-p2mw-1.jpg',
      alt: 'Coaching Clinic P2MW 2025 bersama mentor dan mahasiswa'
    },
    {
      num: '02 / 05',
      title: 'Diskusi Millat University Uzbekistan',
      desc: 'Pertukaran wawasan kewirausahaan dan peluang kolaborasi internasional bersama Millat Umidi University Uzbekistan.',
      img: 'assets/images/millat-fnd.jpg',
      alt: 'Focus Group Discussion UGPreneurs bersama Millat University Uzbekistan'
    },
    {
      num: '03 / 05',
      title: 'Sinergi Disindag Kota Depok',
      desc: 'Sinergi program pembinaan UMKM lokal dan perluasan akses pasar bagi bisnis rintisan mahasiswa.',
      img: 'assets/images/disindag-meeting-1.png',
      alt: 'Pertemuan pengurus UGPreneurs dengan Dinas Perindustrian dan Perdagangan Kota Depok'
    },
    {
      num: '04 / 05',
      title: 'Hari Kewirausahaan Nasional',
      desc: 'Partisipasi aktif delegasi mahasiswa Gunadarma dalam forum kewirausahaan Kementerian UMKM Republik Indonesia.',
      img: 'assets/images/hkn-2025.jpg',
      alt: 'Delegasi UGPreneurs menghadiri Peringatan Hari Kewirausahaan Nasional'
    },
    {
      num: '05 / 05',
      title: 'Agenda KOPDAR & Bonding Pengurus',
      desc: 'Pertemuan rutin lintas divisi untuk menjaga kekompakan tim dan merancang inisiatif komunitas berikutnya.',
      img: 'assets/images/kopdar.jpg',
      alt: 'Kegiatan KOPDAR pengurus dan anggota UGPreneurs'
    }
  ];

  // 0. Button Press Ripple + Tactile Spring & Section Transition Animations
  function triggerAnim(el, cls) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  document.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('.btn, .tab, .nav__toggle');
    if (!btn || btn.disabled) return;
    btn.classList.add('is-pressed');
    setTimeout(() => btn.classList.remove('is-pressed'), 180);

    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement('span');
    ripple.className = 'ugp-ripple';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${(e.clientX ? e.clientX - rect.left : rect.width / 2) - size / 2}px`;
    ripple.style.top = `${(e.clientY ? e.clientY - rect.top : rect.height / 2) - size / 2}px`;
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  });

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute('href');
    if (!hash || hash === '#') return;
    const target = document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    triggerAnim(target, 'ugp-section-arrive');
    if (history.pushState) history.pushState(null, '', hash);
  });

  // 1. Mobile Navigation Drawer + Escape + Dropdown card deep-linking
  const nav = document.querySelector('.nav');
  const navToggle = document.querySelector('.nav__toggle');
  if (nav && navToggle) {
    const bars = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
    const cross = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
    const setNavOpen = (open) => {
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-locked', open);
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.innerHTML = open ? cross : bars;
    };
    navToggle.addEventListener('click', () => setNavOpen(!nav.classList.contains('is-open')));
    nav.addEventListener('click', (e) => {
      if (nav.classList.contains('is-open') && e.target.closest('a[href]')) setNavOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setNavOpen(false);
        navToggle.focus();
      }
    });
  }

  // 2. Misi Eksternal / Misi Internal Tab Switcher (works on file:// and http://)
  const misiTabs = Array.from(document.querySelectorAll('#tentang [role="tab"]'));
  misiTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      misiTabs.forEach((t) => {
        const active = t === tab;
        t.setAttribute('aria-selected', String(active));
        const panelId = t.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (panel) {
          panel.hidden = !active;
          if (active) triggerAnim(panel, 'ugp-panel-enter');
        }
      });
    });
  });

  // 3. Divisi Tab Switcher + Nav dropdown jump links
  const divTabs = Array.from(document.querySelectorAll('[data-div-tab]'));
  const divPanel = document.getElementById('divisi-panel');
  const divTitle = document.getElementById('div-title');
  const divKoord = document.getElementById('div-koord');
  const divFungsi = document.getElementById('div-fungsi');
  const divSubtim = document.getElementById('div-subtim');
  const divProker = document.getElementById('div-proker');
  const divImg = document.getElementById('div-img');

  function renderDivisi(key) {
    const d = DIVISI_DATA[key];
    if (!d || !divTitle) return;
    divTabs.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.divTab === key)));
    divTitle.textContent = d.title;
    divKoord.textContent = d.koord;
    divFungsi.textContent = d.fungsi;
    divSubtim.textContent = d.subtim;
    divProker.textContent = d.program;
    if (divImg) {
      divImg.src = d.foto;
      divImg.alt = `Foto ${d.koord}, ${d.title}`;
    }
    triggerAnim(divPanel, 'ugp-panel-enter');
  }
  divTabs.forEach((btn) => {
    btn.addEventListener('click', () => renderDivisi(btn.dataset.divTab));
  });
  document.querySelectorAll('[data-jump-div]').forEach((link) => {
    link.addEventListener('click', () => renderDivisi(link.dataset.jumpDiv));
  });

  // 4. Region Search Filter (with Loading, Empty, and Reset states)
  const regionSearch = document.getElementById('region-search');
  const regionCards = Array.from(document.querySelectorAll('[data-region-item]'));
  const regionEmpty = document.getElementById('region-empty');
  const regionStatus = document.getElementById('region-status');
  const regionReset = document.getElementById('region-reset');
  let searchTimer = null;

  function applyRegionFilter() {
    if (!regionSearch) return;
    const q = regionSearch.value.trim().toLowerCase();
    let visible = 0;
    regionCards.forEach((row) => {
      const hay = (row.dataset.regionItem || '').toLowerCase();
      const match = !q || hay.includes(q);
      row.hidden = !match;
      if (match) visible += 1;
    });
    if (regionEmpty) regionEmpty.hidden = visible > 0;
    if (regionStatus) {
      regionStatus.textContent = visible > 0
        ? `Menampilkan ${visible} dari ${regionCards.length} region kampus.`
        : 'Tidak ada region atau kampus yang cocok dengan kata kunci tersebut.';
    }
  }
  if (regionSearch) {
    regionSearch.addEventListener('input', () => {
      if (regionStatus) regionStatus.textContent = 'Memfilter daftar region…';
      clearTimeout(searchTimer);
      searchTimer = setTimeout(applyRegionFilter, 100);
    });
  }
  if (regionReset) {
    regionReset.addEventListener('click', () => {
      if (!regionSearch) return;
      regionSearch.value = '';
      applyRegionFilter();
      regionSearch.focus();
    });
  }

  // 5. Timeline Year Filter
  const tlBtns = Array.from(document.querySelectorAll('[data-tl-filter]'));
  const tlRows = Array.from(document.querySelectorAll('[data-tl-year]'));
  const tlEmpty = document.getElementById('tl-empty');
  tlBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const year = btn.dataset.tlFilter;
      tlBtns.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
      let count = 0;
      tlRows.forEach((row) => {
        const show = year === 'all' || row.dataset.tlYear === year;
        row.hidden = !show;
        if (show) count += 1;
      });
      if (tlEmpty) tlEmpty.hidden = count > 0;
    });
  });

  // 6. Portofolio Kegiatan Interactive Gallery (Tabs + Prev/Next)
  let galIdx = 0;
  const galImg = document.getElementById('gal-img');
  const galNum = document.getElementById('gal-num');
  const galTitle = document.getElementById('gal-title');
  const galDesc = document.getElementById('gal-desc');
  const galTabs = Array.from(document.querySelectorAll('[data-gal-idx]'));
  const galPrev = document.getElementById('gal-prev');
  const galNext = document.getElementById('gal-next');

  const galStage = document.querySelector('.ugp-gallery-stage');
  function renderGallery(idx) {
    galIdx = (idx + GALLERY_DATA.length) % GALLERY_DATA.length;
    const item = GALLERY_DATA[galIdx];
    if (galImg) { galImg.src = item.img; galImg.alt = item.alt; }
    if (galNum) galNum.textContent = item.num;
    if (galTitle) galTitle.textContent = item.title;
    if (galDesc) galDesc.textContent = item.desc;
    galTabs.forEach((b) => b.setAttribute('aria-selected', String(Number(b.dataset.galIdx) === galIdx)));
    triggerAnim(galStage, 'ugp-panel-enter');
  }
  galTabs.forEach((b) => b.addEventListener('click', () => renderGallery(Number(b.dataset.galIdx))));
  if (galPrev) galPrev.addEventListener('click', () => renderGallery(galIdx - 1));
  if (galNext) galNext.addEventListener('click', () => renderGallery(galIdx + 1));

  // 7. Workshop Poster Switcher (Tabs + Clickable Rows) + Modal Lightbox
  const posterDialog = document.getElementById('poster-dialog');
  const posterImg = document.getElementById('poster-dialog-img');
  const posterTitle = document.getElementById('poster-dialog-title');
  const posterClose = document.getElementById('poster-dialog-close');
  const posterStageBtn = document.getElementById('poster-stage-btn');
  const posterStageImg = document.getElementById('poster-stage-img');
  const posterTabs = Array.from(document.querySelectorAll('[data-poster-tab]'));
  const posterRows = Array.from(document.querySelectorAll('[data-poster-row]'));
  let lastTrigger = null;

  function selectPoster(idx) {
    const tab = posterTabs[idx];
    if (!tab) return;
    posterTabs.forEach((b, i) => b.setAttribute('aria-selected', String(i === idx)));
    posterRows.forEach((r, i) => r.classList.toggle('is-active', i === idx));
    if (posterStageImg && posterStageBtn) {
      posterStageImg.src = tab.dataset.posterSrc;
      posterStageImg.alt = tab.dataset.posterAlt || 'Poster Workshop P2MW';
      posterStageBtn.dataset.posterSrc = tab.dataset.posterSrc;
      posterStageBtn.dataset.posterTitle = tab.dataset.posterTitle;
      posterStageBtn.dataset.posterAlt = tab.dataset.posterAlt;
      triggerAnim(posterStageImg, 'ugp-panel-enter');
    }
  }
  posterTabs.forEach((btn, i) => btn.addEventListener('click', () => selectPoster(i)));
  posterRows.forEach((row, i) => {
    row.addEventListener('click', () => selectPoster(i));
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectPoster(i); }
    });
  });

  if (posterStageBtn && posterDialog && posterImg && posterTitle) {
    posterStageBtn.addEventListener('click', () => {
      lastTrigger = posterStageBtn;
      posterImg.src = posterStageBtn.dataset.posterSrc;
      posterImg.alt = posterStageBtn.dataset.posterAlt || 'Poster Workshop P2MW';
      posterTitle.textContent = posterStageBtn.dataset.posterTitle || 'Poster Kegiatan';
      posterDialog.showModal();
    });
  }
  if (posterClose && posterDialog) {
    posterClose.addEventListener('click', () => posterDialog.close());
    posterDialog.addEventListener('close', () => { if (lastTrigger) lastTrigger.focus(); });
    posterDialog.addEventListener('click', (e) => { if (e.target === posterDialog) posterDialog.close(); });
  }

  // 8. Struktur Pengurus Interactive Portrait Switcher (Click, Hover, Keyboard Enter/Space)
  const peekRoot = document.querySelector('[data-peek]');
  if (peekRoot) {
    const peekRows = Array.from(peekRoot.querySelectorAll('[data-peek-to]'));
    const peekImgs = Array.from(peekRoot.querySelectorAll('[data-peek-for]'));
    const showPeek = (key) => {
      peekRows.forEach((r) => r.classList.toggle('is-on', r.dataset.peekTo === key));
      peekImgs.forEach((img) => { img.hidden = img.dataset.peekFor !== key; });
    };
    peekRows.forEach((row) => {
      row.addEventListener('click', () => showPeek(row.dataset.peekTo));
      row.addEventListener('mouseenter', () => showPeek(row.dataset.peekTo));
      row.addEventListener('focus', () => showPeek(row.dataset.peekTo));
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showPeek(row.dataset.peekTo); }
      });
    });
  }

  // 9. Form Pendaftaran Validation + Instant Feedback + Direct Email/WA Links
  const form = document.querySelector('form.booking-form');
  if (form) {
    const statusEl = form.querySelector('[data-form-status]');
    const resultBox = document.getElementById('form-result');
    const resultText = document.getElementById('form-result-text');
    const waLink = document.getElementById('form-wa-link');
    const mailLink = document.getElementById('form-mail-link');

    const fields = [
      { id: 'f-nama', err: 'err-nama', msg: 'Isi nama lengkap mahasiswa.' },
      { id: 'f-email', err: 'err-email', msg: 'Isi alamat email yang valid (mengandung @).' },
      { id: 'f-region', err: 'err-region', msg: 'Pilih region kampus Gunadarma kamu.' },
      { id: 'f-divisi', err: 'err-divisi', msg: 'Pilih divisi yang diminati.' }
    ];

    fields.forEach(({ id, err }) => {
      const el = document.getElementById(id);
      const errEl = document.getElementById(err);
      if (el && errEl) {
        el.addEventListener('input', () => {
          el.removeAttribute('aria-invalid');
          errEl.hidden = true;
        });
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let firstInvalid = null;
      let errCount = 0;

      fields.forEach(({ id, err, msg }) => {
        const el = document.getElementById(id);
        const errEl = document.getElementById(err);
        if (!el || !errEl) return;
        const val = el.value.trim();
        const invalid = !val || (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val));
        if (invalid) {
          el.setAttribute('aria-invalid', 'true');
          el.setAttribute('aria-describedby', err);
          errEl.textContent = msg;
          errEl.hidden = false;
          errCount += 1;
          if (!firstInvalid) firstInvalid = el;
        } else {
          el.removeAttribute('aria-invalid');
          errEl.hidden = true;
        }
      });

      if (errCount > 0) {
        if (resultBox) resultBox.hidden = true;
        if (statusEl) statusEl.textContent = `Periksa kembali ${errCount} kolom yang belum valid di atas.`;
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const nama = document.getElementById('f-nama').value.trim();
      const email = document.getElementById('f-email').value.trim();
      const region = document.getElementById('f-region').value;
      const divisi = document.getElementById('f-divisi').value;

      const bodyText = `Halo UGPreneurs, saya ${nama} (${email}) dari ${region} berminat bergabung di ${divisi}.`;
      if (statusEl) statusEl.textContent = 'Data minat gabung siap dikirim.';
      if (resultText) resultText.textContent = `${nama} (${region}, ${divisi}) siap dikirim ke narahubung resmi UGPreneurs.`;
      if (waLink) waLink.href = `https://wa.me/6282132143662?text=${encodeURIComponent(bodyText)}`;
      if (mailLink) mailLink.href = `mailto:ugpreneur@gmail.com?subject=${encodeURIComponent('Pendaftaran Minat Gabung UGPreneurs')}&body=${encodeURIComponent(bodyText)}`;
      if (resultBox) resultBox.hidden = false;
    });
  }
})();

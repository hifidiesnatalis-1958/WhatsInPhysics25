/* =============================================================
   WIP — What's In Physics (Social Hub)
   - IG grid card 1:1 + thumbnail otomatis dari link IG (snapshot)
   - 1 logo besar di tengah (header)
   ============================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const instagramLink = document.getElementById('instagramLink');
  const modal = document.getElementById('instagramModal');
  const closeModalBtn = document.querySelector('.close-modal');
  const igList = document.getElementById('igList');
  const igSearch = document.getElementById('igSearch');

  /* Thumbnail otomatis dari URL IG via mshots (tanpa API key).
     Set ke false jika ingin thumb manual (isi properti "thumb" pada tiap item). */
  const USE_AUTO_SNAPSHOT = true;
  const SNAP_W = 600, SNAP_H = 600;
  const toSnapshot = (url) => `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=${SNAP_W}&h=${SNAP_H}`;

  /* Postingan awal (3 konten) */
  const IG_POSTS = [
    {
      title: "AI : Friend or Foe?",
      url: "https://www.instagram.com/p/DQQsPwOErps/?igsh=ZmY3ZWEyaXkxNzN1",
      tag: "Postingan"
    },
    {
      title: "A Slice Of Infinity",
      url: "https://www.instagram.com/p/DOF95POksjH/?igsh=MWJuYnRjdHVpZGY0ZA==",
      tag: "Postingan"
    },
    {
      title: "Fenomena Fisika dalam Film The Flash",
      url: "https://www.instagram.com/p/DKRblsxR4is/?igsh=MWM2N2E0eDNhbHBweA==",
      tag: "Postingan"
    },
  ];
  // Tambah baru di atas:
  // IG_POSTS.unshift({ title:"Judul", url:"https://www.instagram.com/p/XXXX", tag:"Poster", thumb:"https://..." });

  /* Animasi click-bounce (click = scale(0.9)) */
  const clickBounce = (el) => { el.style.transform = 'scale(0.9)'; setTimeout(() => { el.style.transform = ''; }, 160); };

  /* Ripple helper */
  function applyRipple(target, ev) {
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = ev.clientX - rect.left - size / 2;
    const y = ev.clientY - rect.top - size / 2;

    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    if (getComputedStyle(target).position === 'static') target.style.position = 'relative';
    target.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  }

  /* Modal control */
  function openModal(){ modal.classList.add('show'); modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; }
  function closeModal(){ modal.classList.remove('show'); modal.setAttribute('aria-hidden','true'); document.body.style.overflow=''; }

  /* Render IG card grid */
  function renderList(filterText = '') {
    if (!igList) return;
    igList.innerHTML = '';
    const q = filterText.trim().toLowerCase();

    const rows = IG_POSTS.filter(p =>
      !q || p.title.toLowerCase().includes(q) || (p.tag && p.tag.toLowerCase().includes(q))
    );

    rows.forEach(p => {
      const thumbUrl = p.thumb ? p.thumb : (USE_AUTO_SNAPSHOT ? toSnapshot(p.url) : '');
      const a = document.createElement('a');
      a.href = p.url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.className = 'ig-card';
      a.setAttribute('role', 'listitem');
      a.innerHTML = `
        <div class="ig-thumb" style="${thumbUrl ? `--img:url('${thumbUrl}')` : ''}"></div>
        <div class="ig-info">
          <div class="ig-title">${p.title}</div>
          ${p.tag ? `<div class="ig-tag">${p.tag}</div>` : ''}
        </div>
      `;
      a.addEventListener('click', (e) => applyRipple(a, e));
      igList.appendChild(a);
    });
  }

  /* Init */
  renderList();
  if (igSearch) igSearch.addEventListener('input', (e) => renderList(e.target.value));

  /* Open/Close modal */
  if (instagramLink) {
    instagramLink.addEventListener('click', (e) => {
      applyRipple(instagramLink, e);
      clickBounce(instagramLink);
      e.preventDefault();
      openModal();
    });
  }
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('show')) closeModal(); });

  /* Ripple & bounce untuk tombol lain (Spotify) */
  document.querySelectorAll('.social-link').forEach(link => {
    if (link.id !== 'instagramLink') {
      link.addEventListener('click', (e) => { applyRipple(link, e); clickBounce(link); });
    }
  });
});

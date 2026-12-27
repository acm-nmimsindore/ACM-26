(function () {
  var DATA = window.ACM_DATA;
  if (!DATA) return;

  var NAV_ITEMS = [
    { href: 'index.html', label: 'Home', num: '01', page: 'home' },
    { href: 'about.html', label: 'About', num: '02', page: 'about' },
    { href: 'events.html', label: 'Events', num: '03', page: 'events' },
    { href: 'rasc.html', label: 'RASc', num: '04', page: 'rasc' },
    { href: 'team.html', label: 'Team', num: '05', page: 'team' },
    { href: 'gallery.html', label: 'Gallery', num: '06', page: 'gallery' },
    { href: 'contact.html', label: 'Contact', num: '07', page: 'contact' }
  ];

  var currentPage = document.body.getAttribute('data-page') || 'home';

  // 1. Scroll Progress Bar
  var progressWrap = document.createElement('div');
  progressWrap.className = 'scroll-progress-wrap';
  progressWrap.setAttribute('aria-hidden', 'true');
  var progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress-bar';
  progressWrap.appendChild(progressBar);
  document.body.prepend(progressWrap);

  function updateScrollProgress() {
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) * 100 : 0;
    progressBar.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  // 2. Render Header
  var headerHost = document.getElementById('site-header');
  if (headerHost) {
    headerHost.className = 'site-header';
    headerHost.innerHTML =
      '<div class="ed-container header-inner">' +
      '  <a href="index.html" class="brand-link" data-testid="link-brand">' +
      '    <span class="brand-logo-box"><img src="assets/acm-chapter-logo.png" alt="ACM NMIMS Indore Student Chapter logo" /></span>' +
      '    <span><div class="brand-title">ACM NMIMS INDORE</div><div class="brand-sub">STME · Student Chapter</div></span>' +
      '  </a>' +
      '  <nav aria-label="Primary navigation" class="desktop-nav">' +
      NAV_ITEMS.map(function (item) {
        var active = item.page === currentPage;
        return (
          '<a href="' +
          item.href +
          '" class="nav-item-link' +
          (active ? ' active' : '') +
          '"><span class="nav-item-num">' +
          item.num +
          '</span><span>' +
          item.label +
          '</span></a>'
        );
      }).join('') +
      '  </nav>' +
      '  <div class="desktop-actions">' +
      '    <a href="' +
      DATA.meta.acmwOfficialUrl +
      '" target="_blank" rel="noopener noreferrer" class="btn-compact-acmw" data-testid="acmw-switcher-compact">Explore ACM-W &#8599;</a>' +
      '    <a href="' +
      DATA.meta.portalLoginUrl +
      '" target="_blank" rel="noopener noreferrer" class="btn-compact-portal" data-testid="link-login">Portal</a>' +
      '  </div>' +
      '  <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Open navigation menu" aria-expanded="false">&#9776;</button>' +
      '</div>' +
      '<div class="mobile-drawer" id="mobileDrawer">' +
      '  <nav aria-label="Mobile navigation" class="mobile-nav-list">' +
      NAV_ITEMS.map(function (item) {
        var active = item.page === currentPage;
        return (
          '<a href="' +
          item.href +
          '" class="mobile-nav-link' +
          (active ? ' active' : '') +
          '"><span><span class="nav-item-num" style="margin-right:0.65rem;">' +
          item.num +
          '</span>' +
          item.label +
          '</span>' +
          (active ? '<span style="width:8px;height:8px;background:#d91e2a;display:inline-block;"></span>' : '') +
          '</a>'
        );
      }).join('') +
      '  </nav>' +
      '  <div style="display:flex;flex-direction:column;gap:0.75rem;margin-top:1.5rem;">' +
      '    <a href="' +
      DATA.meta.acmwOfficialUrl +
      '" target="_blank" rel="noopener noreferrer" class="btn-compact-acmw" style="justify-content:center;padding:0.85rem;">Explore ACM-W &#8599;</a>' +
      '    <a href="' +
      DATA.meta.portalLoginUrl +
      '" target="_blank" rel="noopener noreferrer" class="btn-primary-red">Chapter Portal Login</a>' +
      '  </div>' +
      '</div>';

    var menuBtn = document.getElementById('mobileMenuBtn');
    var drawer = document.getElementById('mobileDrawer');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', function () {
        var isOpen = drawer.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        menuBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
        menuBtn.innerHTML = isOpen ? '&#10005;' : '&#9776;';
      });
      window.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && drawer.classList.contains('open')) {
          drawer.classList.remove('open');
          menuBtn.setAttribute('aria-expanded', 'false');
          menuBtn.innerHTML = '&#9776;';
        }
      });
    }

    window.addEventListener(
      'scroll',
      function () {
        headerHost.classList.toggle('scrolled', window.scrollY > 24);
      },
      { passive: true }
    );
  }

  // 3. Render Footer
  var footerHost = document.getElementById('site-footer');
  if (footerHost) {
    footerHost.className = 'site-footer';
    footerHost.innerHTML =
      '<div class="ed-container ed-section-compact">' +
      '  <div style="padding-bottom:2.5rem;margin-bottom:2.5rem;border-bottom:1px solid rgba(255,255,255,0.1);">' +
      '    <div class="eyebrow-red" style="margin-bottom:0.75rem;">SVKM\'s NMIMS Indore · STME</div>' +
      '    <div class="display-section" style="color:#ffffff;">ACM NMIMS <span style="color:#d91e2a;">INDORE.</span></div>' +
      '  </div>' +
      '  <div class="grid-12" style="padding-bottom:2.5rem;border-bottom:1px solid rgba(255,255,255,0.1);">' +
      '    <div class="span-5" style="display:flex;flex-direction:column;gap:1.1rem;">' +
      '      <div style="display:flex;align-items:center;gap:0.75rem;">' +
      '        <span class="brand-logo-box"><img src="assets/acm-chapter-logo.png" alt="ACM NMIMS Indore logo" /></span>' +
      '        <div><div style="font-family:var(--font-display);font-weight:700;font-size:1.15rem;">ACM NMIMS INDORE</div><div class="font-mono-tech" style="font-size:11px;color:#8e8e98;text-transform:uppercase;letter-spacing:0.14em;">' +
      DATA.meta.officialName +
      '</div></div>' +
      '      </div>' +
      '      <p style="font-size:0.875rem;color:#a1a1aa;max-width:26rem;margin:0;">' +
      DATA.meta.tagline +
      '. Building a rigorous, creative, and inclusive student computing community at ' +
      DATA.meta.school +
      '.</p>' +
      '      <div style="display:flex;gap:0.65rem;padding-top:0.25rem;">' +
      '        <a href="' +
      DATA.meta.instagram +
      '" target="_blank" rel="noopener noreferrer" style="border:1px solid rgba(255,255,255,0.18);padding:0.5rem 0.85rem;font-family:var(--font-mono);font-size:11px;">Instagram</a>' +
      '        <a href="' +
      DATA.meta.linkedin +
      '" target="_blank" rel="noopener noreferrer" style="border:1px solid rgba(255,255,255,0.18);padding:0.5rem 0.85rem;font-family:var(--font-mono);font-size:11px;">LinkedIn</a>' +
      '        <a href="mailto:' +
      DATA.meta.email +
      '" style="border:1px solid rgba(255,255,255,0.18);padding:0.5rem 0.85rem;font-family:var(--font-mono);font-size:11px;">Email</a>' +
      '      </div>' +
      '    </div>' +
      '    <div class="span-3">' +
      '      <div class="eyebrow-red" style="margin-bottom:1rem;">Navigation</div>' +
      '      <div style="display:flex;flex-direction:column;gap:0.6rem;font-size:0.875rem;">' +
      NAV_ITEMS.map(function (item) {
        return (
          '<a href="' +
          item.href +
          '" style="color:#a1a1aa;display:inline-flex;gap:0.5rem;align-items:baseline;"><span class="nav-item-num">' +
          item.num +
          '</span><span>' +
          item.label +
          '</span></a>'
        );
      }).join('') +
      '      </div>' +
      '    </div>' +
      '    <div class="span-4" style="display:flex;flex-direction:column;gap:1rem;">' +
      '      <div class="eyebrow-red">Chapter Ecosystem &amp; Contact</div>' +
      '      <div style="font-size:0.875rem;color:#a1a1aa;display:flex;flex-direction:column;gap:0.5rem;">' +
      '        <a href="mailto:' +
      DATA.meta.email +
      '" style="color:#ffffff;">' +
      DATA.meta.email +
      '</a>' +
      '        <span>' +
      DATA.meta.campus +
      '</span>' +
      '      </div>' +
      '      <div style="display:flex;flex-wrap:wrap;gap:0.65rem;padding-top:0.25rem;">' +
      '        <a href="' +
      DATA.meta.officialWebsiteUrl +
      '" target="_blank" rel="noopener noreferrer" style="border:1px solid rgba(255,255,255,0.18);padding:0.5rem 0.85rem;font-family:var(--font-mono);font-size:11px;text-transform:uppercase;">Official Portal &#8599;</a>' +
      '        <a href="' +
      DATA.meta.acmwOfficialUrl +
      '" target="_blank" rel="noopener noreferrer" class="btn-compact-acmw" style="padding:0.5rem 0.85rem;">Explore ACM-W &#8599;</a>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '  <div style="padding-top:1.75rem;display:flex;flex-wrap:wrap;justify-content:space-between;gap:1rem;font-family:var(--font-mono);font-size:11px;color:#71717a;">' +
      '    <span>&copy; ' +
      new Date().getFullYear() +
      ' ' +
      DATA.meta.officialName +
      '. All rights reserved.</span>' +
      '    <span>Next Chapter Election: ' +
      DATA.meta.nextElectionDate +
      '</span>' +
      '  </div>' +
      '</div>';
  }

  // 4. Scroll Reveal Observer
  var revealEls = document.querySelectorAll('.reveal-block');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.setAttribute('data-visible', 'true');
    });
  }

  // 5. CountUp Observer
  var countEls = document.querySelectorAll('[data-countup]');
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reducedMotion) {
    var cio = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var target = parseInt(el.getAttribute('data-countup'), 10);
          if (isNaN(target)) return;
          cio.unobserve(el);
          var start = performance.now();
          var dur = 850;
          function step(now) {
            var p = Math.min((now - start) / dur, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = String(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.3 }
    );
    countEls.forEach(function (el) {
      cio.observe(el);
    });
  }
})();

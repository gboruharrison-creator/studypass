(function () {
  'use strict';

  /* ─── NAV HTML ──────────────────────────────────────────────────── */

  var NAV_HTML =
    '<nav class="site-nav" id="site-nav">' +
    '<div class="nav-inner container">' +
      '<a href="/" class="logo" style="display:flex;align-items:center;text-decoration:none">' +
        '<svg width="140" height="34" viewBox="0 0 160 40" xmlns="http://www.w3.org/2000/svg">' +
          '<circle cx="20" cy="20" r="18" fill="#13432D"/>' +
          '<circle cx="20" cy="20" r="14" fill="none" stroke="#2EBF72" stroke-width="1.2" stroke-dasharray="3 2"/>' +
          '<text x="20" y="26" font-family="Georgia,serif" font-size="18" font-weight="700" fill="#ffffff" text-anchor="middle" font-style="italic">S</text>' +
          '<text x="46" y="26" class="logo-study" font-family="Georgia,serif" font-size="19" font-weight="500" fill="#13432D" letter-spacing="-0.4">Study</text>' +
          '<text x="101" y="26" class="logo-pass" font-family="Georgia,serif" font-size="19" font-weight="400" fill="#239059" letter-spacing="-0.4" font-style="italic">Pass</text>' +
        '</svg>' +
      '</a>' +
      '<div class="nav-center">' +
        '<div class="nav-dropdown">' +
          '<a href="/coming-to-italy">Coming to Italy</a>' +
          '<div class="nav-dropdown-menu">' +
            '<a href="/guide">University Study</a>' +
            '<a href="/school-finder">Free School Finder</a>' +
            '<a href="/work-relocation">Work Visa</a>' +
            '<a href="/vocational">Vocational Route</a>' +
            '<a href="/family">Family Arrival</a>' +
          '</div>' +
        '</div>' +
        '<div class="nav-dropdown">' +
          '<a href="/living-in-italy">Living in Italy</a>' +
          '<div class="nav-dropdown-menu">' +
            '<a href="/permesso">Permesso Renewal</a>' +
            '<a href="/family#isee">ISEE Declaration</a>' +
            '<a href="/family#reunification">Family Reunification</a>' +
            '<a href="/citizenship">Citizenship</a>' +
          '</div>' +
        '</div>' +
        '<div class="nav-dropdown">' +
          '<a href="/cv">Documents &amp; CV</a>' +
          '<div class="nav-dropdown-menu">' +
            '<a href="/cv">Europass CV</a>' +
            '<a href="/guide">Guides</a>' +
            '<a href="/legalization">Legalization</a>' +
            '<a href="/translation">Certified Translation</a>' +
          '</div>' +
        '</div>' +
        '<a href="/about">About</a>' +
      '</div>' +
      '<div class="nav-right">' +
        '<a class="nav-wa" href="https://wa.me/393517546455?text=' + encodeURIComponent('Hi StudyPass, I have a question.') + '" target="_blank" rel="noopener">WhatsApp</a>' +
        '<a class="btn btn-primary btn-sm" href="/contact">Get help now →</a>' +
      '</div>' +
      '<button class="nav-burger" id="nav-burger" aria-expanded="false" aria-label="Open menu">' +
        '<span></span><span></span><span></span>' +
      '</button>' +
    '</div>' +
    '<div class="nav-overlay" id="nav-overlay">' +
      '<div class="nav-overlay-inner container">' +
        '<span class="nav-overlay-group">Coming to Italy</span>' +
        '<a href="/coming-to-italy">Overview</a>' +
        '<a href="/guide">University Study</a>' +
        '<a href="/school-finder">Free School Finder</a>' +
        '<a href="/work-relocation">Work Visa</a>' +
        '<a href="/vocational">Vocational Route</a>' +
        '<a href="/family">Family Arrival</a>' +
        '<span class="nav-overlay-group">Living in Italy</span>' +
        '<a href="/living-in-italy">Overview</a>' +
        '<a href="/permesso">Permesso Renewal</a>' +
        '<a href="/family#isee">ISEE Declaration</a>' +
        '<a href="/family#reunification">Family Reunification</a>' +
        '<a href="/citizenship">Citizenship</a>' +
        '<span class="nav-overlay-group">Documents &amp; CV</span>' +
        '<a href="/cv">Europass CV</a>' +
        '<a href="/guide">Guides</a>' +
        '<a href="/legalization">Legalization</a>' +
        '<a href="/translation">Certified Translation</a>' +
        '<span class="nav-overlay-group">More</span>' +
        '<a href="/about">About</a>' +
        '<a href="/faq">FAQ</a>' +
        '<a href="/contact">Contact</a>' +
      '</div>' +
      '<div class="nav-overlay-actions container">' +
        '<a class="nav-wa-large" href="https://wa.me/393517546455?text=' + encodeURIComponent('Hi StudyPass, I have a question.') + '" target="_blank" rel="noopener">WhatsApp us →</a>' +
        '<a class="btn btn-primary btn-full" href="/contact">Get help now →</a>' +
      '</div>' +
    '</div>' +
    '</nav>';

  /* ─── FOOTER HTML ───────────────────────────────────────────────── */

  var FOOTER_HTML =
    '<footer class="site-footer">' +
    '<div class="footer-top">' +
      '<div class="container">' +
        '<div class="footer-top-inner">' +
          '<div class="footer-brand">' +
            '<a href="/" class="logo" style="display:flex;align-items:center;text-decoration:none">' +
              '<svg width="120" height="28" viewBox="0 0 160 40" xmlns="http://www.w3.org/2000/svg">' +
                '<circle cx="20" cy="20" r="18" fill="#13432D"/>' +
                '<circle cx="20" cy="20" r="14" fill="none" stroke="#2EBF72" stroke-width="1.2" stroke-dasharray="3 2"/>' +
                '<text x="20" y="26" font-family="Georgia,serif" font-size="18" font-weight="700" fill="#ffffff" text-anchor="middle" font-style="italic">S</text>' +
                '<text x="46" y="26" class="logo-study" font-family="Georgia,serif" font-size="19" font-weight="500" fill="#13432D" letter-spacing="-0.4">Study</text>' +
                '<text x="101" y="26" class="logo-pass" font-family="Georgia,serif" font-size="19" font-weight="400" fill="#239059" letter-spacing="-0.4" font-style="italic">Pass</text>' +
              '</svg>' +
            '</a>' +
            '<p>Italy-based specialists for non-EU immigrants — students, workers, families.</p>' +
          '</div>' +
          '<nav class="footer-nav" aria-label="Footer navigation">' +
            '<a href="/coming-to-italy">Coming to Italy</a>' +
            '<a href="/living-in-italy">Living in Italy</a>' +
            '<a href="/cv">Documents</a>' +
            '<a href="/legalization">Legalization</a>' +
            '<a href="/about">About</a>' +
            '<a href="/faq">FAQ</a>' +
            '<a href="/contact">Contact</a>' +
          '</nav>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="footer-bottom">' +
      '<div class="container">' +
        '<div class="footer-bottom-inner">' +
          '<span>© ' + new Date().getFullYear() + ' StudyPass · studypass.co</span>' +
          '<span><a href="https://wa.me/393517546455?text=' + encodeURIComponent('Hi StudyPass, I have a question.') + '" target="_blank" rel="noopener">WhatsApp +39 351 754 6455</a></span>' +
          '<span><a href="#">Privacy</a> · <a href="#">Terms</a></span>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '</footer>';

  /* ─── INJECT NAV + FOOTER ───────────────────────────────────────── */

  document.body.insertAdjacentHTML('afterbegin', NAV_HTML);
  document.body.insertAdjacentHTML('beforeend', FOOTER_HTML);

  /* ─── ACTIVE NAV LINK ───────────────────────────────────────────── */

  var path = window.location.pathname;
  document.querySelectorAll('.nav-center a, .nav-overlay-inner a').forEach(function (a) {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });

  /* ─── BURGER MENU ───────────────────────────────────────────────── */

  var burger  = document.getElementById('nav-burger');
  var overlay = document.getElementById('nav-overlay');

  function openMenu() {
    overlay.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    overlay.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  burger.addEventListener('click', function () {
    overlay.classList.contains('open') ? closeMenu() : openMenu();
  });

  overlay.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });

  /* ─── ACCORDION ─────────────────────────────────────────────────── */

  document.querySelectorAll('.accordion-trigger').forEach(function (trigger) {
    var panelId = trigger.getAttribute('aria-controls');
    var panel   = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;

    panel.style.overflow = 'hidden';

    if (trigger.getAttribute('aria-expanded') === 'true') {
      panel.style.maxHeight = panel.scrollHeight + 'px';
    } else {
      panel.style.maxHeight = '0';
      trigger.setAttribute('aria-expanded', 'false');
    }

    trigger.addEventListener('click', function () {
      var isOpen    = this.getAttribute('aria-expanded') === 'true';
      var accordion = this.closest('.accordion');

      if (accordion) {
        accordion.querySelectorAll('.accordion-trigger').forEach(function (t) {
          if (t === trigger) return;
          if (t.getAttribute('aria-expanded') === 'true') {
            var p = document.getElementById(t.getAttribute('aria-controls'));
            t.setAttribute('aria-expanded', 'false');
            if (p) p.style.maxHeight = '0';
          }
        });
      }

      if (isOpen) {
        this.setAttribute('aria-expanded', 'false');
        panel.style.maxHeight = '0';
      } else {
        this.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  /* ─── FORM VALIDATION ───────────────────────────────────────────── */

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function getOrCreateErrorEl(field) {
    var el = field.parentElement.querySelector('.form-error-msg');
    if (!el) {
      el = document.createElement('span');
      el.className = 'form-error-msg';
      field.parentElement.appendChild(el);
    }
    return el;
  }

  function showFieldError(field, msg) {
    field.classList.add('is-error');
    var el = getOrCreateErrorEl(field);
    el.textContent = msg;
    el.classList.add('visible');
  }

  function clearFieldError(field) {
    field.classList.remove('is-error');
    var el = field.parentElement.querySelector('.form-error-msg');
    if (el) el.classList.remove('visible');
  }

  function validateField(field) {
    var val = field.value.trim();
    if (field.hasAttribute('data-required') && !val) {
      showFieldError(field, field.getAttribute('data-required') || 'This field is required.');
      return false;
    }
    if (field.hasAttribute('data-email') && val && !EMAIL_RE.test(val)) {
      showFieldError(field, 'Please enter a valid email address.');
      return false;
    }
    clearFieldError(field);
    return true;
  }

  document.querySelectorAll('form[data-validate]').forEach(function (form) {
    var fields = form.querySelectorAll('[data-required], [data-email]');

    fields.forEach(function (field) {
      field.addEventListener('input', function () { clearFieldError(this); });
      field.addEventListener('blur',  function () { validateField(this); });
    });

    form.addEventListener('submit', function (e) {
      var valid = true;
      fields.forEach(function (field) {
        if (!validateField(field)) valid = false;
      });
      e.preventDefault();
      if (!valid) {
        var first = form.querySelector('.is-error');
        if (first) first.focus();
        return;
      }
      sendFormToWhatsApp(form);
    });
  });

  /* ─── CONTACT PAGE: ?sent=true ──────────────────────────────────── */

  if (window.location.search.indexOf('sent=true') !== -1) {
    var successEl = document.querySelector('.form-success');
    if (successEl) {
      successEl.classList.add('visible');
      successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  /* ─── NAV TRANSPARENCY (hero-dark pages) ───────────────────────── */

  var siteNav     = document.getElementById('site-nav');
  var hasHeroDark = document.querySelector('.hero-dark');

  if (siteNav && hasHeroDark) {
    siteNav.classList.add('nav-transparent');

    function onScroll() {
      if (window.scrollY > 50) {
        siteNav.classList.remove('nav-transparent');
      } else {
        siteNav.classList.add('nav-transparent');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ─── SCROLL-IN ANIMATIONS ──────────────────────────────────────── */

  if ('IntersectionObserver' in window) {
    var fadeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          fadeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('[data-fade]').forEach(function (el) {
      fadeObserver.observe(el);
    });
  } else {
    document.querySelectorAll('[data-fade]').forEach(function (el) {
      el.classList.add('in-view');
    });
  }

  /* ─── INLINE LEAD FORMS ─────────────────────────────────────────── */

  document.querySelectorAll('[data-lead-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var origText = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Sending…';

      var data = {};
      var fd = new FormData(form);
      fd.forEach(function (v, k) { data[k] = v; });

      fetch('https://formspree.io/f/xaqkzqyz', {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      .then(function (r) {
        if (r.ok) {
          form.style.display = 'none';
          var s = form.parentElement.querySelector('.lead-success');
          if (s) s.style.display = 'block';
        } else {
          btn.disabled = false;
          btn.textContent = origText;
        }
      })
      .catch(function () {
        btn.disabled = false;
        btn.textContent = origText;
      });
    });
  });

})();


/* ─── WHATSAPP FUNNEL ───────────────────────────────────────────── */

var SP_WA_NUMBER = '393517546455';

function spWaLink(text) {
  return 'https://wa.me/' + SP_WA_NUMBER + '?text=' + encodeURIComponent(text);
}

function spPageName() {
  var t = (document.title || '').split(/\s[—–-]\s/)[0].trim();
  return t || 'StudyPass';
}

function spTrack(label) {
  try { if (window.gtag) window.gtag('event', 'whatsapp_click', { label: label }); } catch (e) {}
}

/* Build a WhatsApp message from a booking form and open the chat.
   Formspree still gets a copy in the background so no enquiry is lost. */
function sendFormToWhatsApp(form) {
  var subj = form.querySelector('input[name="_subject"]');
  var topic = subj ? subj.value.replace(/^New (booking|enquiry)\s*[—–-]\s*/i, '').trim() : spPageName();
  var lines = ['Hi StudyPass, I’d like help with: ' + topic, ''];
  form.querySelectorAll('input, select, textarea').forEach(function (f) {
    if (!f.name || f.type === 'hidden' || f.type === 'submit') return;
    var v = (f.value || '').trim();
    if (!v) return;
    var lab = form.querySelector('label[for="' + f.id + '"]');
    var name = lab ? lab.textContent.replace(/\*/g, '').trim() : f.name;
    lines.push(name + ': ' + v);
  });
  var text = lines.join('\n');

  try {
    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = v; });
    data._subject = (data._subject || 'New enquiry') + ' (sent via WhatsApp)';
    fetch(form.getAttribute('action') || 'https://formspree.io/f/xaqkzqyz', {
      method: 'POST', keepalive: true,
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).catch(function () {});
  } catch (e) {}

  spTrack('form:' + topic);
  var btn = form.querySelector('button[type="submit"]');
  if (btn) { btn.disabled = true; btn.textContent = 'Opening WhatsApp…'; }
  window.location.href = spWaLink(text);
  setTimeout(function () { if (btn) { btn.disabled = false; btn.innerHTML = 'Continue on WhatsApp &rarr;'; } }, 4000);
}

(function () {
  /* Booking forms: WhatsApp is the main action */
  document.querySelectorAll('form[data-validate]').forEach(function (form) {
    form.querySelectorAll('input[name="whatsapp"]').forEach(function (f) {
      f.removeAttribute('data-required');
      var lab = form.querySelector('label[for="' + f.id + '"]');
      if (lab) {
        var req = lab.querySelector('.req'); if (req) req.remove();
        if (!/optional/i.test(lab.textContent)) lab.insertAdjacentHTML('beforeend', ' <span style="font-weight:400;opacity:.6">(optional)</span>');
      }
    });
    var btn = form.querySelector('button[type="submit"]');
    if (btn) btn.innerHTML = 'Continue on WhatsApp &rarr;';
    var note = form.querySelector('.form-note');
    if (note) note.innerHTML = 'Opens WhatsApp with your details filled in &mdash; just press send. We reply within 24 hours.';
  });

  /* Floating WhatsApp button on every page */
  var css = document.createElement('style');
  css.textContent =
    '#sp-wa-float{position:fixed;right:20px;bottom:20px;z-index:9000;display:flex;align-items:center;gap:.5rem;background:#25D366;color:#fff;text-decoration:none;font-weight:600;font-size:.9375rem;padding:.75rem 1.125rem .75rem .875rem;border-radius:100px;box-shadow:0 8px 24px rgba(13,13,11,.22);transition:transform .18s,box-shadow .18s;font-family:inherit;line-height:1}' +
    '#sp-wa-float:hover{transform:translateY(-2px);box-shadow:0 12px 28px rgba(13,13,11,.28)}' +
    '#sp-wa-float svg{width:24px;height:24px;flex:none}' +
    '@media (max-width:600px){#sp-wa-float{right:14px;bottom:calc(14px + env(safe-area-inset-bottom));padding:.875rem}#sp-wa-float span{display:none}}' +
    '@media print{#sp-wa-float{display:none}}';
  document.head.appendChild(css);

  var a = document.createElement('a');
  a.id = 'sp-wa-float';
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', 'Chat with StudyPass on WhatsApp');
  var isHome = /^\/(index(\.html)?)?$/.test(window.location.pathname);
  a.href = spWaLink(isHome ? 'Hi StudyPass, I have a question about moving to Italy.'
                           : 'Hi StudyPass, I’m on your "' + spPageName() + '" page and I have a question.');
  a.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.9-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4a10.4 10.4 0 0 1-1.7-5.7C5.1 9.9 10 5.1 16 5.1s10.9 4.8 10.9 10.7S22 26.4 16 26.4zm6-8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.3c.2.2 2.3 3.5 5.6 4.9.8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.7-.4z"/></svg><span>Chat on WhatsApp</span>';
  a.addEventListener('click', function () { spTrack('float:' + spPageName()); });
  document.body.appendChild(a);

  /* Count clicks on any other WhatsApp link too */
  document.addEventListener('click', function (e) {
    var l = e.target.closest && e.target.closest('a[href*="wa.me/"]');
    if (l && l.id !== 'sp-wa-float') spTrack('link:' + spPageName());
  });
})();

/* ─── EXIT-INTENT POPUP ─────────────────────────────────────────── */

(function () {
  var skipPages = ['/admin'];
  var currentPath = window.location.pathname;
  for (var i = 0; i < skipPages.length; i++) {
    if (currentPath.indexOf(skipPages[i]) !== -1) return;
  }
  try { if (localStorage.getItem('lead_captured') === 'true') return; } catch (e) {}

  var css = document.createElement('style');
  css.textContent =
    '#sp-popup{display:none;position:fixed;inset:0;background:rgba(13,13,11,.65);z-index:9999;align-items:center;justify-content:center;padding:1.25rem;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}' +
    '#sp-popup.open{display:flex}' +
    '#sp-card{background:#FEFEFE;max-width:460px;width:100%;padding:2.5rem 2.25rem 2rem;position:relative;border-radius:16px;box-shadow:0 24px 60px rgba(13,13,11,.18),0 0 0 0.5px rgba(13,13,11,.08)}' +
    '#sp-accent{position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#13432D,#2EBF72);border-radius:16px 16px 0 0}' +
    '#sp-close{position:absolute;top:.875rem;right:1rem;background:none;border:none;font-size:1.375rem;cursor:pointer;color:#999997;line-height:1;font-family:inherit;padding:4px;border-radius:4px;transition:color .15s}' +
    '#sp-close:hover{color:#0D0D0B}' +
    '#sp-card h3{font-family:Georgia,serif;font-size:1.25rem;font-weight:400;color:#13432D;margin:0 0 .625rem;line-height:1.3;letter-spacing:-.01em}' +
    '#sp-card .sp-sub{font-size:.9375rem;color:#525250;margin:0 0 1.5rem;line-height:1.7}' +
    '#sp-wa-cta{display:block;text-align:center;text-decoration:none;width:100%;background:#25D366;color:#fff;padding:.9375rem 1.5rem;font-size:.9375rem;border-radius:100px;font-weight:600;transition:transform .18s,box-shadow .18s;box-sizing:border-box}' +
    '#sp-wa-cta:hover{transform:translateY(-1px);box-shadow:0 6px 20px rgba(37,211,102,.35)}' +
    '#sp-form input{width:100%;border:.5px solid rgba(13,13,11,.15);border-radius:10px;padding:.75rem 1rem;font-size:.9375rem;font-family:inherit;outline:none;box-sizing:border-box;transition:border-color .15s,box-shadow .15s;color:#0D0D0B}' +
    '#sp-form input:focus{border-color:#239059;border-width:1px;box-shadow:0 0 0 3px rgba(35,144,89,.1)}' +
    '#sp-form input::placeholder{color:#999997}' +
    '#sp-form button{width:100%;background:#13432D;color:#F6F3EE;border:none;padding:.875rem 1.5rem;font-size:.9375rem;font-family:inherit;cursor:pointer;border-radius:100px;margin-top:.5rem;font-weight:500;transition:background .18s,transform .18s,box-shadow .18s;letter-spacing:.01em}' +
    '#sp-form button:hover{background:#1B6847;transform:translateY(-1px);box-shadow:0 6px 20px rgba(19,67,45,.28)}' +
    '#sp-form button:active{transform:translateY(0)}' +
    '#sp-form button:disabled{opacity:.55;cursor:default;transform:none;box-shadow:none}' +
    '.sp-note{font-size:.75rem;color:#999997;text-align:center;margin-top:.875rem;margin-bottom:0;line-height:1.5}' +
    '#sp-success{display:none;text-align:center;padding:1.75rem 0}' +
    '#sp-success p{font-size:1.0625rem;color:#13432D;font-weight:500;line-height:1.5;margin:0}';
  document.head.appendChild(css);

  var el = document.createElement('div');
  el.id = 'sp-popup';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', 'Free deadline calendar');
  el.innerHTML =
    '<div id="sp-card">' +
      '<div id="sp-accent"></div>' +
      '<button id="sp-close" aria-label="Close">×</button>' +
      '<div id="sp-body">' +
        '<h3>Free: The 2027/28 Italy Deadline Calendar</h3>' +
        '<p class="sp-sub">Every deadline immigrants in Italy need — Universitaly, CIMEA, DSU, visa, permesso. One page, free, sent straight to your WhatsApp.</p>' +
        '<a id="sp-wa-cta" target="_blank" rel="noopener" href="' + spWaLink('Hi StudyPass, please send me the free 2027/28 Italy deadline calendar.') + '">Send it to me on WhatsApp &rarr;</a>' +
        '<p class="sp-note">Opens WhatsApp with a message ready &mdash; just press send.</p>' +
      '</div>' +
    '</div>';
  document.body.appendChild(el);

  function openPopup() {
    try { if (localStorage.getItem('lead_captured') === 'true') return; } catch (e) {}
    document.getElementById('sp-popup').classList.add('open');
    var f = document.getElementById('sp-wa-float'); if (f) f.style.display = 'none';
  }
  function closePopup() {
    document.getElementById('sp-popup').classList.remove('open');
    var f = document.getElementById('sp-wa-float'); if (f) f.style.display = '';
  }

  document.getElementById('sp-close').addEventListener('click', closePopup);
  document.getElementById('sp-popup').addEventListener('click', function (e) {
    if (e.target === this) closePopup();
  });

  var fired = false;
  document.addEventListener('mouseleave', function (e) {
    if (fired || e.clientY >= 20) return;
    fired = true;
    setTimeout(openPopup, 200);
  });

  if (/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)) {
    setTimeout(function () {
      if (!fired) { fired = true; openPopup(); }
    }, 45000);
  }

  document.getElementById('sp-wa-cta').addEventListener('click', function () {
    try { localStorage.setItem('lead_captured', 'true'); } catch (e) {}
    spTrack('popup');
    setTimeout(closePopup, 300);
  });
})();

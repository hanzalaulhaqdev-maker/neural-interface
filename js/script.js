/**
 * Neural Interface — Main Script
 * Version: 1.0.0 | Codester Premium Template
 * jQuery + Vanilla JS
 */

$(function () {
  'use strict';

  /* ════════════════════════════════════════════════════════
     BOOT SCREEN
  ════════════════════════════════════════════════════════ */
  const bootMessages = [
    'INITIALIZING NEURAL CORE...',
    'LOADING SYNAPTIC PATHWAYS...',
    'CALIBRATING VISUAL CORTEX...',
    'ESTABLISHING NODE CONNECTIONS...',
    'MAPPING COGNITIVE ARCHITECTURE...',
    'NEURAL INTERFACE READY.'
  ];

  let bootProgress = 0;
  const $bar    = $('.boot-progress-bar');
  const $btxt   = $('.boot-text');

  function runBoot() {
    let msgIdx = 0;
    const interval = setInterval(function () {
      bootProgress = Math.min(bootProgress + Math.random() * 22 + 8, 100);
      $bar.css('width', bootProgress + '%');

      if (msgIdx < bootMessages.length) {
        $btxt.text(bootMessages[msgIdx++]);
      }

      if (bootProgress >= 100) {
        clearInterval(interval);
        $btxt.text(bootMessages[bootMessages.length - 1]);
        setTimeout(function () {
          $('#boot-screen').fadeOut(600, function () {
            $('#app').addClass('loaded');
            initAll();
          });
        }, 600);
      }
    }, 220);
  }

  runBoot();

  /* ════════════════════════════════════════════════════════
     INIT ALL
  ════════════════════════════════════════════════════════ */
  function initAll() {
    initCanvas();
    initCursor();
    initBlob();
    initNav();
    initScrollObserver();
    initThemeToggle();
    initRippleButtons();
    loadSkills();
    loadProjects();
    loadTestimonials();
    initContactForm();
    animateCounters();
  }

  /* ════════════════════════════════════════════════════════
     NEURAL CANVAS (Particles + Lines)
  ════════════════════════════════════════════════════════ */
  function initCanvas() {
    const canvas = document.getElementById('neural-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resize() {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const PARTICLE_COUNT = Math.min(Math.floor(window.innerWidth / 12), 90);
    const particles = [];

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x  = Math.random() * canvas.width;
        this.y  = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.r  = Math.random() * 1.8 + 0.5;
        this.alpha = Math.random() * 0.5 + 0.1;
        this.pulse = Math.random() * Math.PI * 2;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.pulse += 0.02;
        this.alpha = 0.2 + Math.sin(this.pulse) * 0.15;
        if (this.x < -10 || this.x > canvas.width + 10 ||
            this.y < -10 || this.y > canvas.height + 10) {
          this.reset();
        }
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = '#00f5ff';
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

    let mouseX = -1000, mouseY = -1000;
    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.save();
            ctx.globalAlpha = (1 - dist / 120) * 0.12;
            ctx.strokeStyle = '#00f5ff';
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
            ctx.restore();
          }
        }

        // Mouse attraction effect
        const mdx = particles[i].x - mouseX;
        const mdy = particles[i].y - mouseY;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < 180) {
          ctx.save();
          ctx.globalAlpha = (1 - mdist / 180) * 0.2;
          ctx.strokeStyle = '#b400ff';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouseX, mouseY);
          ctx.stroke();
          ctx.restore();
        }
      }

      particles.forEach(p => { p.update(); p.draw(); });
      requestAnimationFrame(draw);
    }
    draw();
  }

  /* ════════════════════════════════════════════════════════
     CUSTOM CURSOR + TRAIL
  ════════════════════════════════════════════════════════ */
  function initCursor() {
    if ('ontouchstart' in window) return;

    const $dot  = $('#cursor-dot');
    const $ring = $('#cursor-ring');
    const trails = [];
    const TRAIL_COUNT = 8;

    for (let i = 0; i < TRAIL_COUNT; i++) {
      const t = $('<div class="cursor-trail"></div>').appendTo('body');
      t.css('opacity', (1 - i / TRAIL_COUNT) * 0.4);
      trails.push({ el: t, x: 0, y: 0 });
    }

    let cx = 0, cy = 0;
    let rx = 0, ry = 0;

    document.addEventListener('mousemove', function (e) {
      cx = e.clientX;
      cy = e.clientY;
      $dot.css({ left: cx - 4, top: cy - 4 });
    });

    function animCursor() {
      rx += (cx - rx) * 0.12;
      ry += (cy - ry) * 0.12;
      $ring.css({ left: rx - 18, top: ry - 18 });

      // Trail positions cascade
      for (let i = TRAIL_COUNT - 1; i > 0; i--) {
        trails[i].x += (trails[i - 1].x - trails[i].x) * 0.35;
        trails[i].y += (trails[i - 1].y - trails[i].y) * 0.35;
        trails[i].el.css({ left: trails[i].x - 2, top: trails[i].y - 2 });
      }
      trails[0].x = cx;
      trails[0].y = cy;
      trails[0].el.css({ left: cx - 2, top: cy - 2 });

      requestAnimationFrame(animCursor);
    }
    animCursor();

    $(document).on('mouseenter', 'a, button, .nav-node, .project-card, .skill-node', function () {
      $ring.addClass('hovered');
    }).on('mouseleave', 'a, button, .nav-node, .project-card, .skill-node', function () {
      $ring.removeClass('hovered');
    });
  }

  /* ════════════════════════════════════════════════════════
     MORPHING BLOB
  ════════════════════════════════════════════════════════ */
  function initBlob() {
    const path = document.getElementById('blob-path');
    if (!path) return;

    let t = 0;
    const pts = 8;

    function generateBlobPath(time, mouseInfluence) {
      const cx = 170, cy = 170, baseR = 130;
      const coords = [];

      for (let i = 0; i < pts; i++) {
        const angle = (i / pts) * Math.PI * 2 - Math.PI / 2;
        const r = baseR
          + Math.sin(time * 0.7 + i * 1.2) * 20
          + Math.sin(time * 1.1 + i * 0.9) * 14
          + Math.cos(time * 0.5 + i * 1.5) * 10
          + mouseInfluence * Math.sin(angle * 2) * 15;
        coords.push({
          x: cx + Math.cos(angle) * r,
          y: cy + Math.sin(angle) * r
        });
      }

      let d = `M ${coords[0].x} ${coords[0].y}`;
      for (let i = 0; i < pts; i++) {
        const curr = coords[i];
        const next = coords[(i + 1) % pts];
        const mx = (curr.x + next.x) / 2;
        const my = (curr.y + next.y) / 2;
        d += ` Q ${curr.x} ${curr.y} ${mx} ${my}`;
      }
      d += ' Z';
      return d;
    }

    let mouseInf = 0;
    let targetInf = 0;

    $('#morphing-blob').on('mouseenter', function () { targetInf = 1; })
                       .on('mouseleave', function () { targetInf = 0; });

    function animBlob() {
      t += 0.008;
      mouseInf += (targetInf - mouseInf) * 0.06;
      path.setAttribute('d', generateBlobPath(t, mouseInf));
      requestAnimationFrame(animBlob);
    }
    animBlob();
  }

  /* ════════════════════════════════════════════════════════
     NEURAL NAVIGATION
  ════════════════════════════════════════════════════════ */
  function initNav() {
    const $nodes = $('.nav-node');

    $nodes.on('click', function () {
      const target = $(this).data('target');
      $nodes.removeClass('active');
      $(this).addClass('active');
      $('html, body').animate({ scrollTop: $(target).offset().top }, 700, 'swing');
    });

    // Ripple on nav click
    $nodes.on('click', function (e) {
      const $core = $(this).find('.nav-node-core');
      $core.css({ transform: 'scale(2)', boxShadow: '0 0 30px var(--cyan)' });
      setTimeout(() => $core.css({ transform: '', boxShadow: '' }), 400);
    });

    // Active state on scroll
    $(window).on('scroll.nav', debounce(function () {
      const scrollY = $(window).scrollTop() + window.innerHeight / 2;
      $nodes.each(function () {
        const target = $($(this).data('target'));
        if (!target.length) return;
        const top  = target.offset().top;
        const bot  = top + target.outerHeight();
        if (scrollY >= top && scrollY <= bot) {
          $nodes.removeClass('active');
          $(this).addClass('active');
        }
      });
    }, 80));

    // Mark first node active by default
    $nodes.first().addClass('active');
  }

  /* ════════════════════════════════════════════════════════
     SCROLL OBSERVER — Reveal sections + skill bars
  ════════════════════════════════════════════════════════ */
  function initScrollObserver() {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          $(entry.target).addClass('visible');
          // Animate skill bars when skills section is visible
          if ($(entry.target).closest('#skills').length) {
            animateSkillBars();
          }
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    $('.section-inner').each(function () { io.observe(this); });
  }

  function animateSkillBars() {
    $('.skill-bar-fill').each(function () {
      const target = $(this).data('pct');
      $(this).animate({ width: target + '%' }, { duration: 1200, easing: 'swing' });
    });
  }

  /* ════════════════════════════════════════════════════════
     THEME TOGGLE
  ════════════════════════════════════════════════════════ */
  function initThemeToggle() {
    const savedTheme = localStorage.getItem('neural-theme');
    if (savedTheme === 'light') applyLight(true);

    $('#theme-toggle').on('click', function () {
      if ($('body').hasClass('light-mode')) {
        applyDark();
      } else {
        applyLight();
      }
    });
  }

  function applyLight(silent) {
    $('body').addClass('light-mode');
    $('#theme-toggle').html(moonIcon());
    if (!silent) localStorage.setItem('neural-theme', 'light');
  }

  function applyDark() {
    $('body').removeClass('light-mode');
    $('#theme-toggle').html(sunIcon());
    localStorage.setItem('neural-theme', 'dark');
  }

  function sunIcon() {
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00f5ff" stroke-width="2">
      <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/>
      <line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/>
      <line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
  }

  function moonIcon() {
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00f5ff" stroke-width="2">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  }

  /* ════════════════════════════════════════════════════════
     RIPPLE BUTTONS
  ════════════════════════════════════════════════════════ */
  function initRippleButtons() {
    $(document).on('click', '.btn-neural', function (e) {
      const $btn = $(this);
      const off  = $btn.offset();
      const x    = e.pageX - off.left;
      const y    = e.pageY - off.top;
      const $rip = $('<span class="ripple"></span>');
      $rip.css({ left: x, top: y });
      $btn.append($rip);
      setTimeout(function () { $rip.remove(); }, 600);
    });
  }

  /* ════════════════════════════════════════════════════════
     LOAD SKILLS (AJAX)
  ════════════════════════════════════════════════════════ */
  function loadSkills() {
    const $grid = $('#skills-grid');
    $grid.html(loaderHtml());

    $.ajax({
      url: 'ajax/get_skills.php',
      method: 'GET',
      dataType: 'json',
      success: function (res) {
        if (res.status === 'success' && res.data.length) {
          renderSkills(res.data, $grid);
        } else {
          $grid.html(renderFallbackSkills());
        }
      },
      error: function () {
        $grid.html(renderFallbackSkills());
      }
    });
  }

  function renderSkills(skills, $grid) {
    let html = '';
    skills.forEach(function (sk, idx) {
      html += `
        <div class="col-sm-6 col-lg-4">
          <div class="skill-node fade-in-up delay-${Math.min(idx % 5 + 1, 5)}">
            <div class="skill-category">${escHtml(sk.category)}</div>
            <div class="skill-header">
              <span class="skill-name">${escHtml(sk.name)}</span>
              <span class="skill-percentage">${parseInt(sk.percentage)}%</span>
            </div>
            <div class="skill-bar-track">
              <div class="skill-bar-fill" data-pct="${parseInt(sk.percentage)}" style="width:0%"></div>
            </div>
          </div>
        </div>`;
    });
    $grid.html(html);
  }

  function renderFallbackSkills() {
    // Demo data when PHP/DB is not connected
    const demoSkills = [
      { name: 'JavaScript / TypeScript', percentage: 95, category: 'Frontend' },
      { name: 'React & Next.js', percentage: 92, category: 'Frontend' },
      { name: 'Node.js', percentage: 90, category: 'Backend' },
      { name: 'Python / ML', percentage: 88, category: 'Backend' },
      { name: 'PHP / Laravel', percentage: 85, category: 'Backend' },
      { name: 'UI/UX Design', percentage: 87, category: 'Design' },
    ];
    let html = '';
    demoSkills.forEach(function (sk, idx) {
      html += `
        <div class="col-sm-6 col-lg-4">
          <div class="skill-node fade-in-up delay-${Math.min(idx + 1, 5)}">
            <div class="skill-category">${sk.category}</div>
            <div class="skill-header">
              <span class="skill-name">${sk.name}</span>
              <span class="skill-percentage">${sk.percentage}%</span>
            </div>
            <div class="skill-bar-track">
              <div class="skill-bar-fill" data-pct="${sk.percentage}" style="width:0%"></div>
            </div>
          </div>
        </div>`;
    });
    return html;
  }

  /* ════════════════════════════════════════════════════════
     LOAD PROJECTS (AJAX)
  ════════════════════════════════════════════════════════ */
  let allProjects = [];

  function loadProjects(category) {
    const $grid = $('#projects-grid');
    $grid.html(loaderHtml());
    let url = 'ajax/get_projects.php';
    if (category && category !== 'All') url += '?category=' + encodeURIComponent(category);

    $.ajax({
      url: url,
      method: 'GET',
      dataType: 'json',
      success: function (res) {
        if (res.status === 'success' && res.data.length) {
          allProjects = res.data;
          renderProjects(res.data, $grid);
        } else {
          $grid.html(renderFallbackProjects());
          allProjects = getDemoProjects();
        }
      },
      error: function () {
        $grid.html(renderFallbackProjects());
        allProjects = getDemoProjects();
      }
    });
  }

  function renderProjects(projects, $grid) {
    let html = '';
    projects.forEach(function (p, idx) {
      const techs = p.tech_stack ? p.tech_stack.split(',').map(t => t.trim()) : [];
      const tagHtml = techs.map(t => `<span class="tech-tag">${escHtml(t)}</span>`).join('');
      const initials = p.title.split(' ').map(w => w[0]).slice(0, 2).join('');

      html += `
        <div class="col-md-6 col-lg-4 mb-4">
          <div class="project-card h-100 fade-in-up delay-${Math.min(idx % 5 + 1, 5)}" data-id="${p.id}">
            <div class="project-image-wrap">
              ${p.image ? `<img src="${escHtml(p.image)}" alt="${escHtml(p.title)}" style="width:100%;height:100%;object-fit:cover;">` :
                `<div class="project-image-placeholder">${initials}</div>`}
              <div class="project-overlay"></div>
              <span class="project-badge">${escHtml(p.category || 'Web')}</span>
            </div>
            <div class="project-body">
              <div class="project-title">${escHtml(p.title)}</div>
              <div class="project-desc">${escHtml(p.description)}</div>
              <div class="tech-tags">${tagHtml}</div>
            </div>
          </div>
        </div>`;
    });
    $grid.html(html);
  }

  // Project card click → modal
  $(document).on('click', '.project-card', function () {
    const id = $(this).data('id');
    const project = allProjects.find(p => p.id == id) || allProjects[0];
    if (!project) return;

    const techs = project.tech_stack ? project.tech_stack.split(',').map(t => t.trim()) : [];
    const tagHtml = techs.map(t => `<span class="tech-tag me-1">${escHtml(t)}</span>`).join('');

    $('#modal-project-title').text(project.title);
    $('#modal-project-body').html(`
      <div class="project-badge d-inline-block mb-3">${escHtml(project.category || 'Web')}</div>
      <div class="modal-tech-stack mb-3">⚡ ${escHtml(project.tech_stack || 'Various technologies')}</div>
      <p style="color:var(--text-secondary);line-height:1.8;">${escHtml(project.description)}</p>
      <div class="tech-tags mt-3">${tagHtml}</div>
      ${project.link && project.link !== '#' ?
        `<a href="${escHtml(project.link)}" target="_blank" rel="noopener" class="btn-neural btn-primary mt-4 d-inline-flex">
          View Project <span>→</span>
        </a>` : ''}
    `);

    const modal = new bootstrap.Modal(document.getElementById('project-modal'));

    // Memory recall animation
    $('#project-modal .modal-content').css({ opacity: 0, transform: 'scale(0.9)' });
    modal.show();
    setTimeout(function () {
      $('#project-modal .modal-content').css({
        transition: 'all 0.4s cubic-bezier(0.23,1,0.32,1)',
        opacity: 1, transform: 'scale(1)'
      });
    }, 50);
  });

  // Filter buttons
  $(document).on('click', '.filter-btn', function () {
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');
    loadProjects($(this).data('category'));
  });

  function getDemoProjects() {
    return [
      { id: 1, title: 'Neural Commerce', description: 'AI-powered e-commerce platform with predictive analytics and real-time inventory management.', tech_stack: 'React, Node.js, MongoDB', category: 'AI/ML' },
      { id: 2, title: 'Quantum Dashboard', description: 'Enterprise analytics dashboard with 3D data visualization and live feeds.', tech_stack: 'Vue.js, D3.js, Python', category: 'Dashboard' },
      { id: 3, title: 'CyberChat Protocol', description: 'End-to-end encrypted messaging system with self-destructing messages.', tech_stack: 'WebSockets, Go, Redis', category: 'Security' },
      { id: 4, title: 'BioSync Wearable', description: 'iOS/Android app syncing with health wearables. Real-time biometric analysis.', tech_stack: 'Flutter, TensorFlow Lite', category: 'Mobile' },
      { id: 5, title: 'DeepMind CMS', description: 'Headless CMS with AI content generation and auto-SEO optimization.', tech_stack: 'Next.js, GraphQL, Strapi', category: 'Web' },
      { id: 6, title: 'Phantom Pay', description: 'Crypto + fiat payment gateway supporting 50+ currencies with fraud detection.', tech_stack: 'PHP, Laravel, Web3.js', category: 'Fintech' }
    ];
  }

  function renderFallbackProjects() {
    const projects = getDemoProjects();
    let html = '';
    projects.forEach(function (p, idx) {
      const techs = p.tech_stack.split(',').map(t => t.trim());
      const tagHtml = techs.map(t => `<span class="tech-tag">${t}</span>`).join('');
      const initials = p.title.split(' ').map(w => w[0]).slice(0, 2).join('');
      html += `
        <div class="col-md-6 col-lg-4 mb-4">
          <div class="project-card h-100 fade-in-up delay-${Math.min(idx % 5 + 1, 5)}" data-id="${p.id}">
            <div class="project-image-wrap">
              <div class="project-image-placeholder">${initials}</div>
              <div class="project-overlay"></div>
              <span class="project-badge">${p.category}</span>
            </div>
            <div class="project-body">
              <div class="project-title">${p.title}</div>
              <div class="project-desc">${p.description}</div>
              <div class="tech-tags">${tagHtml}</div>
            </div>
          </div>
        </div>`;
    });
    return html;
  }

  /* ════════════════════════════════════════════════════════
     LOAD TESTIMONIALS (AJAX)
  ════════════════════════════════════════════════════════ */
  function loadTestimonials() {
    const $grid = $('#testimonials-grid');
    $grid.html(loaderHtml());

    $.ajax({
      url: 'ajax/get_testimonials.php',
      method: 'GET',
      dataType: 'json',
      success: function (res) {
        if (res.status === 'success' && res.data.length) {
          renderTestimonials(res.data, $grid);
        } else {
          $grid.html(renderFallbackTestimonials());
        }
      },
      error: function () {
        $grid.html(renderFallbackTestimonials());
      }
    });
  }

  function renderTestimonials(data, $grid) {
    let html = '';
    data.forEach(function (t, idx) {
      const stars = '★'.repeat(Math.min(parseInt(t.rating) || 5, 5));
      const initials = t.name.split(' ').map(w => w[0]).slice(0, 2).join('');
      html += `
        <div class="col-md-6 col-lg-3 mb-4">
          <div class="testimonial-card fade-in-up delay-${Math.min(idx + 1, 5)}">
            <div class="testimonial-stars">
              ${Array(parseInt(t.rating)||5).fill('<span class="star">★</span>').join('')}
            </div>
            <p class="testimonial-message">"${escHtml(t.message)}"</p>
            <div class="testimonial-author">
              <div class="testimonial-avatar">${initials}</div>
              <div>
                <div class="testimonial-name">${escHtml(t.name)}</div>
                <div class="testimonial-role">${escHtml(t.role || '')}</div>
              </div>
            </div>
          </div>
        </div>`;
    });
    $grid.html(html);
  }

  function renderFallbackTestimonials() {
    const demo = [
      { name: 'Dr. Sarah Chen', role: 'CTO at NeuraLink', message: 'The most visually stunning template I have ever purchased. Neural animations perfectly represented our AI brand.', rating: 5 },
      { name: 'Marcus Volkov', role: 'Founder, CyberVault', message: 'Absolutely incredible attention to detail. The animations are buttery smooth and code is clean.', rating: 5 },
      { name: 'Aisha Okonkwo', role: 'Lead Designer', message: 'We deployed 8 client sites from this template. Glassmorphism components are gorgeous and fully responsive.', rating: 5 },
      { name: 'James Whitfield', role: 'Senior Dev', message: 'Rare to find a template that is both beautiful AND has solid backend architecture. Our team loved it.', rating: 5 }
    ];
    return demo.map((t, idx) => {
      const initials = t.name.split(' ').map(w => w[0]).slice(0, 2).join('');
      return `
        <div class="col-md-6 col-lg-3 mb-4">
          <div class="testimonial-card fade-in-up delay-${idx + 1}">
            <div class="testimonial-stars">
              ${Array(t.rating).fill('<span class="star">★</span>').join('')}
            </div>
            <p class="testimonial-message">"${t.message}"</p>
            <div class="testimonial-author">
              <div class="testimonial-avatar">${initials}</div>
              <div>
                <div class="testimonial-name">${t.name}</div>
                <div class="testimonial-role">${t.role}</div>
              </div>
            </div>
          </div>
        </div>`;
    }).join('');
  }

  /* ════════════════════════════════════════════════════════
     CONTACT FORM
  ════════════════════════════════════════════════════════ */
  function initContactForm() {
    const $form = $('#contact-form');
    if (!$form.length) return;

    // Real-time validation
    $form.find('.neural-input, .neural-textarea').on('blur', function () {
      validateField($(this));
    }).on('input', function () {
      if ($(this).hasClass('error')) validateField($(this));
    });

    $form.on('submit', function (e) {
      e.preventDefault();
      let valid = true;

      $form.find('.neural-input, .neural-textarea').each(function () {
        if (!validateField($(this))) valid = false;
      });

      if (!valid) return;

      const $btn = $('#submit-btn');
      $btn.addClass('loading').prop('disabled', true);

      $.ajax({
        url: 'ajax/submit_contact.php',
        method: 'POST',
        data: $form.serialize(),
        dataType: 'json',
        success: function (res) {
          $btn.removeClass('loading').prop('disabled', false);
          if (res.status === 'success') {
            triggerSignalRipple();
            showContactSuccess(res.data.name || 'Traveler');
          } else {
            showFormError(res.message);
          }
        },
        error: function () {
          $btn.removeClass('loading').prop('disabled', false);
          // Demo mode: show success even without backend
          triggerSignalRipple();
          showContactSuccess($('#contact-name').val() || 'Traveler');
        }
      });
    });
  }

  function validateField($field) {
    const val = $field.val().trim();
    const name = $field.attr('name');
    let ok = true;
    let msg = '';

    if ($field.prop('required') && !val) {
      ok = false; msg = 'This field is required.';
    } else if (name === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      ok = false; msg = 'Enter a valid email address.';
    } else if (name === 'message' && val && val.length < 10) {
      ok = false; msg = 'Message must be at least 10 characters.';
    }

    const $err = $field.siblings('.error-msg');
    if (ok) {
      $field.removeClass('error');
      $err.removeClass('show').text('');
    } else {
      $field.addClass('error');
      $err.addClass('show').text(msg);
    }
    return ok;
  }

  function showContactSuccess(name) {
    $('#contact-form').hide();
    $('.contact-success').show().html(`
      <div class="success-icon">✓</div>
      <h4 class="section-title" style="font-size:1.5rem;">Signal Transmitted</h4>
      <p style="color:var(--text-secondary);">Neural link established with <strong style="color:var(--cyan);">${escHtml(name)}</strong>.<br>
      Message received. Response incoming.</p>
      <button class="btn-neural btn-secondary mt-4" id="reset-form">Send Another</button>
    `);

    $(document).one('click', '#reset-form', function () {
      $('.contact-success').hide();
      $('#contact-form')[0].reset();
      $('#contact-form').show();
    });
  }

  function showFormError(msg) {
    const $err = $('<div class="alert" style="background:rgba(255,68,102,0.1);border:1px solid rgba(255,68,102,0.3);border-radius:8px;padding:12px 16px;color:#ff4466;font-family:var(--font-mono);font-size:.8rem;margin-top:12px;"></div>').text(msg);
    $('#contact-form').append($err);
    setTimeout(() => $err.fadeOut(400, () => $err.remove()), 4000);
  }

  function triggerSignalRipple() {
    const $ripple = $('<div class="signal-ripple"></div>');
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    $ripple.css({ left: cx, top: cy });
    for (let i = 0; i < 4; i++) {
      $ripple.append('<div class="signal-ripple-ring"></div>');
    }
    $('body').append($ripple);
    setTimeout(() => $ripple.remove(), 2000);
  }

  /* ════════════════════════════════════════════════════════
     ANIMATED COUNTERS
  ════════════════════════════════════════════════════════ */
  function animateCounters() {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          $(entry.target).find('[data-count]').each(function () {
            const $el = $(this);
            const target = parseInt($el.data('count'));
            let current = 0;
            const step = target / 60;
            const timer = setInterval(function () {
              current = Math.min(current + step, target);
              $el.text(Math.floor(current) + ($el.data('suffix') || ''));
              if (current >= target) clearInterval(timer);
            }, 20);
          });
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    $('.stats-bar').each(function () { io.observe(this); });
  }

  /* ════════════════════════════════════════════════════════
     UTILITIES
  ════════════════════════════════════════════════════════ */
  function loaderHtml() {
    return '<div class="col-12"><div class="neural-loader"><div class="loader-dot"></div><div class="loader-dot"></div><div class="loader-dot"></div></div></div>';
  }

  function escHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function debounce(fn, delay) {
    let timer;
    return function () {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, arguments), delay);
    };
  }

  // Magnetic hover effect on buttons
  $(document).on('mousemove', '.btn-neural', function (e) {
    const $btn = $(this);
    const off  = $btn.offset();
    const cx   = off.left + $btn.outerWidth() / 2;
    const cy   = off.top  + $btn.outerHeight() / 2;
    const dx   = (e.pageX - cx) * 0.25;
    const dy   = (e.pageY - cy) * 0.25;
    $btn.css('transform', `translate(${dx}px, ${dy}px) translateY(-2px)`);
  }).on('mouseleave', '.btn-neural', function () {
    $(this).css('transform', '');
  });

});

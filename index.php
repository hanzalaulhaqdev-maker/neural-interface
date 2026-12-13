<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">
  <meta name="description" content="Neural Interface — Futuristic AI-powered website template. Premium Codester template.">
  <meta name="author" content="Neural Interface Template">
  <title>Neural Interface — AI-Powered Portfolio</title>

  <!-- Preconnect -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preconnect" href="https://cdn.jsdelivr.net">

  <!-- Bootstrap 5.3 -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">

  <!-- Google Fonts -->
  <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;700;900&family=Rajdhani:wght@300;400;500;600;700&family=Share+Tech+Mono&display=swap" rel="stylesheet">

  <!-- Custom CSS -->
  <link rel="stylesheet" href="css/style.css">
</head>
<body>

<!-- ═══════════════════════════════════════════════════════════
     CUSTOM CURSOR
════════════════════════════════════════════════════════════ -->
<div id="cursor-dot"></div>
<div id="cursor-ring"></div>

<!-- ═══════════════════════════════════════════════════════════
     BOOT SCREEN
════════════════════════════════════════════════════════════ -->
<div id="boot-screen" aria-hidden="true">
  <div class="boot-grid"></div>
  <div class="boot-logo">NEURAL.IO</div>
  <div style="text-align:center;">
    <div class="boot-progress">
      <div class="boot-progress-bar"></div>
    </div>
    <div class="boot-text" style="margin-top:14px;">INITIALIZING NEURAL CORE...</div>
  </div>
</div>

<!-- ═══════════════════════════════════════════════════════════
     NEURAL CANVAS (Particle Background)
════════════════════════════════════════════════════════════ -->
<canvas id="neural-canvas" aria-hidden="true"></canvas>

<!-- ═══════════════════════════════════════════════════════════
     THEME TOGGLE
════════════════════════════════════════════════════════════ -->
<button id="theme-toggle" aria-label="Toggle light/dark mode" title="Toggle theme">
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00f5ff" stroke-width="2">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1" x2="12" y2="3"/>
    <line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/>
    <line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
</button>

<!-- ═══════════════════════════════════════════════════════════
     NEURAL NAVIGATION
════════════════════════════════════════════════════════════ -->
<nav id="neural-nav" aria-label="Neural navigation">
  <div class="nav-node active" data-target="#home" role="button" tabindex="0" aria-label="Go to Home">
    <div class="nav-node-ring"></div>
    <div class="nav-node-core"></div>
    <span class="nav-node-label">Core / Home</span>
  </div>
  <div class="neural-connector" aria-hidden="true"></div>
  <div class="nav-node" data-target="#skills" role="button" tabindex="0" aria-label="Go to Skills">
    <div class="nav-node-ring"></div>
    <div class="nav-node-core"></div>
    <span class="nav-node-label">Cluster / Skills</span>
  </div>
  <div class="neural-connector" aria-hidden="true"></div>
  <div class="nav-node" data-target="#projects" role="button" tabindex="0" aria-label="Go to Projects">
    <div class="nav-node-ring"></div>
    <div class="nav-node-core"></div>
    <span class="nav-node-label">Memory / Projects</span>
  </div>
  <div class="neural-connector" aria-hidden="true"></div>
  <div class="nav-node" data-target="#testimonials" role="button" tabindex="0" aria-label="Go to Testimonials">
    <div class="nav-node-ring"></div>
    <div class="nav-node-core"></div>
    <span class="nav-node-label">Signal / Reviews</span>
  </div>
  <div class="neural-connector" aria-hidden="true"></div>
  <div class="nav-node" data-target="#contact" role="button" tabindex="0" aria-label="Go to Contact">
    <div class="nav-node-ring"></div>
    <div class="nav-node-core"></div>
    <span class="nav-node-label">Output / Contact</span>
  </div>
</nav>

<!-- ═══════════════════════════════════════════════════════════
     APP WRAPPER
════════════════════════════════════════════════════════════ -->
<div id="app">

  <!-- ══════════════════════════════
       HOME SECTION
  ══════════════════════════════ -->
  <section id="home" class="neural-section">
    <div class="section-glow glow-cyan" style="width:700px;height:700px;top:-200px;left:-200px;"></div>

    <div class="container">
      <div class="row align-items-center g-5">
        <div class="col-lg-6">
          <div class="home-content section-inner">
            <div class="home-eyebrow">⬡ Neural Interface v1.0 — Online</div>
            <h1 class="home-title">
              <span class="line-1">Architect of</span>
              <span class="line-2">Digital Minds</span>
            </h1>
            <p class="home-subtitle">
              Full-stack developer &amp; creative technologist crafting AI-powered experiences
              that exist at the intersection of code and consciousness.
            </p>
            <div class="home-actions">
              <a href="#projects" class="btn-neural btn-primary" onclick="$('html,body').animate({scrollTop:$('#projects').offset().top},700);return false;">
                <span>Explore Memory</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
              </a>
              <a href="#contact" class="btn-neural btn-secondary" onclick="$('html,body').animate({scrollTop:$('#contact').offset().top},700);return false;">
                Initiate Link
              </a>
            </div>

            <!-- Stats -->
            <div class="stats-bar mt-5">
              <div class="stat-item">
                <span class="stat-number" data-count="120" data-suffix="+">0+</span>
                <span class="stat-label">Projects Shipped</span>
              </div>
              <div class="stat-item">
                <span class="stat-number" data-count="8" data-suffix="yr">0yr</span>
                <span class="stat-label">Experience</span>
              </div>
              <div class="stat-item">
                <span class="stat-number" data-count="98" data-suffix="%">0%</span>
                <span class="stat-label">Client Satisfaction</span>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-6">
          <div class="blob-container section-inner">
            <!-- Morphing Blob SVG -->
            <div id="morphing-blob">
              <svg class="blob-svg" viewBox="0 0 340 340" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="blob-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%"   stop-color="#00f5ff" stop-opacity="0.9"/>
                    <stop offset="50%"  stop-color="#6600ff" stop-opacity="0.7"/>
                    <stop offset="100%" stop-color="#b400ff" stop-opacity="0.8"/>
                  </linearGradient>
                  <filter id="blob-glow">
                    <feGaussianBlur stdDeviation="8" result="blur"/>
                    <feComposite in="SourceGraphic" in2="blur" operator="over"/>
                  </filter>
                </defs>
                <path id="blob-path" fill="url(#blob-grad)" filter="url(#blob-glow)" opacity="0.85"/>
              </svg>
              <div class="blob-inner-ring"></div>
              <div class="blob-center-text">
                <span class="main-stat">AI</span>
                <span class="sub-stat">Powered</span>
              </div>
            </div>

            <!-- Orbit items -->
            <div class="blob-orbits">
              <div class="orbit-item">⬡ React 18</div>
              <div class="orbit-item">⬡ Node.js</div>
              <div class="orbit-item">⬡ Python ML</div>
              <div class="orbit-item">⬡ AWS Cloud</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ══════════════════════════════
       SKILLS SECTION
  ══════════════════════════════ -->
  <section id="skills" class="neural-section">
    <div class="section-glow glow-purple" style="width:600px;height:600px;top:50%;right:-200px;transform:translateY(-50%);"></div>

    <div class="container">
      <div class="section-inner">
        <div class="row mb-5">
          <div class="col-lg-7">
            <div class="section-tag">Synaptic Cluster</div>
            <h2 class="section-title">
              Neural <span class="gradient-text">Skill Map</span>
            </h2>
            <p style="color:var(--text-secondary);max-width:440px;">
              Each node represents a mastered technology. Hover to feel the connection strength.
              The brain never stops growing.
            </p>
          </div>
        </div>

        <div class="row g-3" id="skills-grid">
          <!-- Populated by AJAX / JS fallback -->
          <div class="col-12">
            <div class="neural-loader">
              <div class="loader-dot"></div>
              <div class="loader-dot"></div>
              <div class="loader-dot"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ══════════════════════════════
       PROJECTS SECTION
  ══════════════════════════════ -->
  <section id="projects" class="neural-section">
    <div class="section-glow glow-cyan" style="width:500px;height:500px;bottom:-100px;left:-100px;"></div>

    <div class="container">
      <div class="section-inner">
        <div class="row mb-4">
          <div class="col-lg-7">
            <div class="section-tag">Memory Archive</div>
            <h2 class="section-title">
              Deployed <span class="gradient-text">Projects</span>
            </h2>
            <p style="color:var(--text-secondary);max-width:480px;">
              Each project is a stored memory — a solved problem, a shipped product.
              Click any node to recall full details.
            </p>
          </div>
        </div>

        <!-- Filter buttons -->
        <div class="project-filters mb-4">
          <button class="filter-btn active" data-category="All">All Systems</button>
          <button class="filter-btn" data-category="AI/ML">AI / ML</button>
          <button class="filter-btn" data-category="Web">Web</button>
          <button class="filter-btn" data-category="Mobile">Mobile</button>
          <button class="filter-btn" data-category="Dashboard">Dashboard</button>
          <button class="filter-btn" data-category="Fintech">Fintech</button>
        </div>

        <div class="row" id="projects-grid">
          <!-- Populated by AJAX -->
        </div>
      </div>
    </div>
  </section>

  <!-- ══════════════════════════════
       TESTIMONIALS SECTION
  ══════════════════════════════ -->
  <section id="testimonials" class="neural-section">
    <div class="section-glow glow-purple" style="width:700px;height:400px;top:50%;left:50%;transform:translate(-50%,-50%);"></div>

    <div class="container">
      <div class="section-inner">
        <div class="row mb-5 text-center">
          <div class="col-12">
            <div class="section-tag justify-content-center">Signal Feedback</div>
            <h2 class="section-title">
              Neural <span class="gradient-text">Responses</span>
            </h2>
            <p style="color:var(--text-secondary);max-width:500px;margin:0 auto;">
              Signals received from the network. Verified transmissions from real collaborators.
            </p>
          </div>
        </div>

        <div class="row" id="testimonials-grid">
          <!-- Populated by AJAX -->
        </div>
      </div>
    </div>
  </section>

  <!-- ══════════════════════════════
       CONTACT SECTION
  ══════════════════════════════ -->
  <section id="contact" class="neural-section">
    <div class="section-glow glow-cyan" style="width:400px;height:400px;bottom:0;right:10%;"></div>

    <div class="container">
      <div class="section-inner">
        <div class="row g-5">
          <!-- Left Column -->
          <div class="col-lg-5">
            <div class="section-tag">Output Terminal</div>
            <h2 class="section-title">
              Open <span class="gradient-text">Channel</span>
            </h2>
            <p style="color:var(--text-secondary);line-height:1.8;margin-bottom:36px;">
              Initiating contact activates a direct neural link. Your message will be
              received, processed, and responded to within 24 hours.
            </p>

            <div class="contact-info-item">
              <div class="contact-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </div>
              <div>
                <div class="contact-info-label">Neural Mail</div>
                <div class="contact-info-text">hello@neural.io</div>
              </div>
            </div>

            <div class="contact-info-item">
              <div class="contact-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div>
                <div class="contact-info-label">Node Location</div>
                <div class="contact-info-text">San Francisco, CA / Remote Worldwide</div>
              </div>
            </div>

            <div class="contact-info-item">
              <div class="contact-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </div>
              <div>
                <div class="contact-info-label">Response Time</div>
                <div class="contact-info-text">Within 24 Hours</div>
              </div>
            </div>

            <!-- Social nodes -->
            <div class="d-flex gap-3 mt-4">
              <a href="#" class="contact-icon" style="text-decoration:none;transition:all 0.3s;color:var(--cyan);" aria-label="GitHub">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
              </a>
              <a href="#" class="contact-icon" style="text-decoration:none;transition:all 0.3s;color:var(--cyan);" aria-label="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="#" class="contact-icon" style="text-decoration:none;transition:all 0.3s;color:var(--cyan);" aria-label="Twitter">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
              </a>
            </div>
          </div>

          <!-- Right Column: Form -->
          <div class="col-lg-7">
            <div class="glass-card p-4 p-md-5">
              <div class="contact-success"></div>

              <form id="contact-form" novalidate>
                <div class="row g-3">
                  <div class="col-sm-6">
                    <div class="neural-form-group">
                      <label class="neural-label" for="contact-name">Your Name</label>
                      <input type="text" class="neural-input" id="contact-name" name="name"
                             placeholder="John Neural" required>
                      <span class="error-msg"></span>
                    </div>
                  </div>
                  <div class="col-sm-6">
                    <div class="neural-form-group">
                      <label class="neural-label" for="contact-email">Email Address</label>
                      <input type="email" class="neural-input" id="contact-email" name="email"
                             placeholder="john@example.com" required>
                      <span class="error-msg"></span>
                    </div>
                  </div>
                  <div class="col-12">
                    <div class="neural-form-group">
                      <label class="neural-label" for="contact-subject">Subject</label>
                      <input type="text" class="neural-input" id="contact-subject" name="subject"
                             placeholder="Project Collaboration Request">
                      <span class="error-msg"></span>
                    </div>
                  </div>
                  <div class="col-12">
                    <div class="neural-form-group">
                      <label class="neural-label" for="contact-message">Message</label>
                      <textarea class="neural-textarea" id="contact-message" name="message"
                                rows="5" placeholder="Describe your project, vision, or just say hello..." required></textarea>
                      <span class="error-msg"></span>
                    </div>
                  </div>
                  <div class="col-12">
                    <button type="submit" class="btn-neural btn-primary" id="submit-btn">
                      <span class="btn-text">Transmit Signal →</span>
                      <div class="btn-spinner"></div>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer style="padding:40px 0;border-top:1px solid var(--glass-border);position:relative;z-index:1;">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-md-6">
          <div style="font-family:var(--font-display);font-size:1.1rem;font-weight:900;letter-spacing:0.15em;background:linear-gradient(135deg,var(--cyan),var(--purple));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">
            NEURAL.IO
          </div>
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--text-muted);letter-spacing:0.15em;margin-top:4px;">
            NEURAL INTERFACE v1.0 — CODESTER PREMIUM
          </div>
        </div>
        <div class="col-md-6 text-md-end mt-3 mt-md-0">
          <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted);">
            &copy; <?php echo date('Y'); ?> Neural Interface Template. Built with precision.
          </div>
        </div>
      </div>
    </div>
  </footer>

</div><!-- /#app -->

<!-- ═══════════════════════════════════════════════════════════
     PROJECT MODAL
════════════════════════════════════════════════════════════ -->
<div class="modal fade" id="project-modal" tabindex="-1" aria-labelledby="modal-project-title" aria-hidden="true">
  <div class="modal-dialog modal-lg modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="modal-project-title">Project Details</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body" id="modal-project-body">
        <!-- Populated by JS -->
      </div>
    </div>
  </div>
</div>

<!-- ═══════════════════════════════════════════════════════════
     SCRIPTS
════════════════════════════════════════════════════════════ -->
<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
<script src="js/script.js"></script>

</body>
</html>

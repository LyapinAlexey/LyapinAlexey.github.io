document.addEventListener('DOMContentLoaded', () => {
  const iconMap = {
    python: 'images/icons/python.svg',
    sql: 'images/icons/sqlite.svg',
    sqlite: 'images/icons/sqlite.svg',
    c: 'images/icons/c.svg',
    bash: 'images/icons/gnubash.svg',
    'c++': 'images/icons/cplusplus.svg',
    flask: 'images/icons/flask.svg',
    fastapi: 'images/icons/fastapi.svg',
    sqlalchemy: 'images/icons/sqlite.svg',
    alembic: 'images/icons/sqlite.svg',
    'pydantic v2': 'images/icons/python.svg',
    marshmallow: 'images/icons/python.svg',
    docker: 'images/icons/docker.svg',
    postgresql: 'images/icons/postgresql.svg',
    redis: 'images/icons/redis.svg',
    'github actions': 'images/icons/github.svg',
    pytest: 'images/icons/pytest.svg',
    k6: 'images/icons/k6.svg',
    ruff: 'images/icons/python.svg',
    mypy: 'images/icons/python.svg',
    prometheus: 'images/icons/python.svg',
    git: 'images/icons/git.svg',
    github: 'images/icons/github.svg',
    'vs code': 'images/icons/vscode.png',
    aws: 'images/icons/aws.png',
    go: 'images/icons/golang.svg',
    gin: 'images/icons/gin.svg',
    pgx: 'images/icons/pgx.svg',
    discord: 'images/icons/discord.svg',
    telegram: 'images/icons/telegram.svg',
    x: 'images/icons/x.svg',
    linkedin: 'images/icons/linkedin.png',
    whatsapp: 'images/icons/whatsapp.svg',
    email: '✉'
  };

  const escapeHTML = (value) =>
    String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');

  const safeHref = (value) => {
    const href = String(value ?? '').trim();
    if (
      (href.startsWith('/') && !href.startsWith('//')) ||
      href.startsWith('./') ||
      href.startsWith('../') ||
      href.startsWith('#') ||
      /^(https?:\/\/|mailto:)/i.test(href)
    ) {
      return href;
    }
    return '#';
  };

  const setText = (id, value, fallback = '') => {
    const element = document.getElementById(id);
    if (element) element.textContent = value || fallback;
  };

  const resolveIcon = (label) => {
    const key = String(label || '').trim().toLowerCase();
    return iconMap[key] || '↗';
  };

  const isImageIcon = (icon) => /\.(svg|png|jpg|jpeg)$/i.test(icon);

  const renderIcon = (label) => {
    const icon = resolveIcon(label);
    if (isImageIcon(icon)) {
      return `<img src="${escapeHTML(icon)}" alt="" aria-hidden="true" />`;
    }
    return `<span aria-hidden="true">${escapeHTML(icon)}</span>`;
  };

  const initMenu = () => {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.primary-nav');
    if (!toggle || !nav) return;

    const setMenu = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      nav.setAttribute('data-open', String(open));
    };

    toggle.addEventListener('click', () => {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', (event) => {
      if (event.target instanceof HTMLAnchorElement) setMenu(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setMenu(false);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 720) setMenu(false);
    });
  };

  const initReveal = () => {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));
  };

  const renderPortfolio = (portfolioData) => {
    const profile = portfolioData.profile || {};
    const interests = Array.isArray(portfolioData.interests)
      ? portfolioData.interests
      : [];
    const skills = portfolioData.skills || {};
    const projects = Array.isArray(portfolioData.projects)
      ? portfolioData.projects
      : [];
    const links = Array.isArray(portfolioData.links) ? portfolioData.links : [];

    setText('bio', profile.bio);
    setText('availability', profile.availability, 'Open to interesting projects');
    setText('role', profile.role, 'Backend Developer');

    const avatar = document.querySelector('.brand-avatar');
    if (avatar && profile.avatar) {
      avatar.src = safeHref(profile.avatar);
    }

    const fullName = String(profile.name || 'Alexey Lyapin').trim();
    const nameParts = fullName.split(/\s+/);
    setText('brandName', fullName);
    setText('firstName', nameParts[0] || 'Alexey');
    setText('lastName', nameParts.slice(1).join(' ') || 'Lyapin');

    const statusImpact = document.getElementById('statusImpact');
    if (statusImpact) {
      const impact = Array.isArray(profile.impact) ? profile.impact : [];
      statusImpact.innerHTML = impact
        .map((item) => `<span>${escapeHTML(item)}</span>`)
        .join('');
    }

    const statusResearch = document.getElementById('statusResearch');
    if (statusResearch) {
      const research = Array.isArray(profile.research) ? profile.research : [];
      statusResearch.innerHTML = research
        .map((item) => `<span>${escapeHTML(item)}</span>`)
        .join('');
    }

    const impactList = document.getElementById('impactList');
    if (impactList) {
      const builder = Array.isArray(profile.builder)
        ? profile.builder
        : Array.isArray(profile.impact)
          ? profile.impact
          : [];
      impactList.innerHTML = builder
        .map(
          (item, index) =>
            `<article><span class="principle-number">${String(index + 1).padStart(2, '0')}</span><p>${escapeHTML(item)}</p></article>`
        )
        .join('');
    }

    const interestsList = document.getElementById('interestsList');
    if (interestsList) {
      interestsList.innerHTML = interests
        .map((item) => `<span>${escapeHTML(item)}</span>`)
        .join('');
    }

    const skillsList = document.getElementById('skillsList');
    if (skillsList) {
      skillsList.innerHTML = Object.entries(skills)
        .map(
          ([group, items]) => `
            <article class="skill-group">
              <h3>${escapeHTML(group)}</h3>
              <div>
                ${(Array.isArray(items) ? items : [])
                  .map(
                    (skill) => `
                      <span class="skill-tag">
                        ${renderIcon(skill)}
                        ${escapeHTML(skill)}
                      </span>
                    `
                  )
                  .join('')}
              </div>
            </article>
          `
        )
        .join('');
    }

    const projectsList = document.getElementById('projectsList');
    if (projectsList) {
      projectsList.innerHTML = projects
        .map(
          (project, index) => `
            <article class="project-feature">
              <div class="project-number">${String(index + 1).padStart(2, '0')}</div>
              <div>
                <p class="project-type">${escapeHTML(project.type || 'Project')}</p>
                <h3>${escapeHTML(project.title)}</h3>
                <p class="project-description">${escapeHTML(project.description)}</p>
                <div class="project-tags">
                  ${(Array.isArray(project.tags) ? project.tags : [])
                    .map((tag) => `<span>${escapeHTML(tag)}</span>`)
                    .join('')}
                </div>
                <div class="project-links">
                  ${(Array.isArray(project.links) ? project.links : [])
                    .map((link) => {
                      const href = safeHref(link.url);
                      const external = /^https?:\/\//i.test(href);
                      return `
                        <a
                          href="${escapeHTML(href)}"
                          ${external ? 'target="_blank" rel="noreferrer"' : ''}
                        >
                          ${escapeHTML(link.label)}
                          <span aria-hidden="true">↗</span>
                        </a>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            </article>
          `
        )
        .join('');
    }

    const linksList = document.getElementById('linksList');
    if (linksList) {
      linksList.innerHTML = links
        .map((link) => {
          const href = safeHref(link.url);
          const external = /^https?:\/\//i.test(href);
          return `
            <a
              href="${escapeHTML(href)}"
              ${external ? 'target="_blank" rel="noreferrer"' : ''}
              aria-label="${escapeHTML(link.name)}"
            >
              ${renderIcon(link.name)}
              <span>${escapeHTML(link.name)}</span>
            </a>
          `;
        })
        .join('');
    }
  };

  initMenu();
  initReveal();

  fetch('data.json')
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Data request failed with status ${response.status}`);
      }
      return response.json();
    })
    .then((portfolioData) => {
      renderPortfolio(portfolioData);
      document.body.classList.add('is-ready');
    })
    .catch((error) => {
      console.error('Failed to load portfolio data:', error);
      const errorMessage = document.getElementById('dataError');
      if (errorMessage) errorMessage.hidden = false;
      document.body.classList.add('is-ready');
    });
});

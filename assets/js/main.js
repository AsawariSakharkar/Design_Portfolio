/**
 * main.js — renders the page from SITE_CONTENT (content.js) + SITE_ICONS.
 * You normally never edit this file; change content.js instead.
 */
(function () {
  "use strict";

  var C = window.SITE_CONTENT || {};
  var ICONS = window.SITE_ICONS || {};

  var ARROW_RIGHT =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ARROW_DIAG =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function $(id) {
    return document.getElementById(id);
  }
  function setText(id, value) {
    var el = $(id);
    if (el && value != null) el.textContent = value;
  }
  function el(tag, className) {
    var e = document.createElement(tag);
    if (className) e.className = className;
    return e;
  }

  // ---- Meta -------------------------------------------------------------
  function renderMeta() {
    var m = C.meta || {};
    if (m.title) document.title = m.title;
    if (m.description) {
      var d = document.querySelector('meta[name="description"]');
      if (d) d.setAttribute("content", m.description);
    }
    if (m.favicon) {
      var link = document.querySelector('link[rel="icon"]');
      if (link) {
        link.setAttribute("href", encodePath(m.favicon));
        var ext = m.favicon.split(".").pop().toLowerCase();
        var types = {
          svg: "image/svg+xml",
          png: "image/png",
          jpg: "image/jpeg",
          jpeg: "image/jpeg",
          ico: "image/x-icon",
          gif: "image/gif",
          webp: "image/webp",
        };
        if (types[ext]) link.setAttribute("type", types[ext]);
      }
    }
  }

  // ---- Header -----------------------------------------------------------
  function renderHeader() {
    var h = C.header || {};
    var assetPrefix = document.body.dataset.siteRoot || "";
    setText("resume-label", h.resumeLabel || "Resume");
    setText("find-me-text", h.findMeText || "You can find me on");

    var btn = $("resume-btn");
    if (btn && h.resumeFile) {
      btn.setAttribute("href", assetPrefix + encodePath(h.resumeFile));
      btn.target = "_blank";
      btn.rel = "noopener noreferrer";
    }

    var list = $("socials-list");
    if (!list) return;
    list.innerHTML = "";
    (h.socials || []).forEach(function (s) {
      if (!s.url) return;
      var li = el("li");
      var a = el("a", "social-link");
      a.href = s.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", s.label || s.icon);
      a.title = s.label || s.icon;
      a.innerHTML = ICONS[s.icon] || "";
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  // ---- Hero -------------------------------------------------------------
  function renderHero() {
    var hero = C.hero || {};
    setText("hero-greeting", hero.greeting);
    setText("hero-name", hero.name);
    var tagline = $("hero-tagline");
    if (tagline) {
      tagline.textContent = hero.tagline || "";
    }
    setText("hero-subtitle", hero.subtitle);
    var img = $("hero-image");
    if (img) {
      img.src = encodePath(hero.image);
      img.alt = hero.imageAlt || "Portfolio portrait";
    }
  }

  // ---- Expertise --------------------------------------------------------
  function renderExpertise() {
    var e = C.expertise || {};
    setText("expertise-heading", e.heading || "Skills");
    var list = $("tags-list");
    if (!list) return;
    list.innerHTML = "";
    var groups = Object.create(null);
    (e.groups || []).forEach(function (groupName) {
      var group = el("li", "tag-group");
      var number = el("span", "tag-group__number");
      number.textContent = groupName.number || "";
      var heading = el("h3", "tag-group__title");
      heading.textContent = groupName.title || groupName;
      var groupList = el("ul", "tag-group__list");
      var description = el("p", "tag-group__description");
      description.textContent = groupName.description || "";
      var divider = el("span", "tag-group__divider");
      divider.setAttribute("aria-hidden", "true");
      group.appendChild(number);
      group.appendChild(heading);
      group.appendChild(description);
      group.appendChild(divider);
      group.appendChild(groupList);
      list.appendChild(group);
      groups[groupName.title || groupName] = groupList;
    });
    (e.tags || []).forEach(function (t) {
      var groupName = t.group || "Skills";
      if (!groups[groupName]) {
        var group = el("li", "tag-group");
        var heading = el("h3", "tag-group__title");
        heading.textContent = groupName;
        var groupList = el("ul", "tag-group__list");
        group.appendChild(heading);
        group.appendChild(groupList);
        list.appendChild(group);
        groups[groupName] = groupList;
      }
      var li = el("li", "tag" + (t.accent ? " tag--accent" : ""));
      li.textContent = t.label;
      if (t.label === "And an Outfit Planner" || t.accent) {
        li.tabIndex = 0;
        li.setAttribute("role", "button");
        li.addEventListener("click", function () {
          var target = $("about-me");
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        li.addEventListener("keypress", function (event) {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            li.click();
          }
        });
      }
      groups[groupName].appendChild(li);
    });
    Object.keys(groups).forEach(function (groupName) {
      if (groups[groupName].children.length) return;
      var placeholder = el("li", "tag tag--placeholder");
      placeholder.textContent =
        groupName === "Prototyping & Tools" ? "[Add tools here]" : "[Add skills here]";
      groups[groupName].appendChild(placeholder);
    });
    var impactPanel = $("impact-panel");
    if (impactPanel) {
      impactPanel.innerHTML = "";
      (e.impact || []).forEach(function (item) {
        var stat = el("li", "impact-panel__item");
        var metric = el("p", "impact-panel__metric");
        metric.textContent = item.metric;
        var caption = el("p", "impact-panel__caption");
        caption.textContent = item.caption;
        stat.appendChild(metric);
        stat.appendChild(caption);
        impactPanel.appendChild(stat);
      });
    }
  }

  // ---- Projects ---------------------------------------------------------
  function renderProjects() {
    var p = C.projects || {};
    setText("projects-heading", p.heading || "My Projects");
    var folder = $("project-folder");
    var panel = $("project-panel");
    if (!folder || !panel) return;
    panel.innerHTML = "";
    var categories = p.categories || [];
    var projects = [];
    categories.forEach(function (category) {
      var categoryTitle = String(category.title || "").toLowerCase();
      var isUiCategory = categoryTitle.indexOf("ui case studies") !== -1;
      var isResearchCategory = categoryTitle.indexOf("research") !== -1 ||
        categoryTitle.indexOf("data visualization") !== -1;
      var isPhysicalProductCategory = categoryTitle.indexOf("physical product") !== -1;
      (category.items || []).forEach(function (item) {
        var filterCategory = isResearchCategory
          ? "Research & Data Visualization"
          : isUiCategory
            ? "Development"
            : isPhysicalProductCategory
              ? "Physical Product"
              : "UX";
        var filters = item.categories || [filterCategory];
        if (!isResearchCategory && !isUiCategory && /research/i.test(item.role || "")) {
          filters = filters.concat("Research");
        }
        var folderCategory = isUiCategory
          ? "ui"
          : isResearchCategory
            ? "dv"
            : isPhysicalProductCategory
              ? "physical"
              : "ux";
        projects.push({ item: item, group: category.title, category: folderCategory, filters: filters });
      });
    });
    if (!categories.length) {
      (p.items || []).forEach(function (item) {
        projects.push({ item: item, group: "Projects", category: "ux", filters: item.categories || ["UX"] });
      });
    }

    projects.sort(function (a, b) {
      if (a.item.gridBefore === b.item.title) return -1;
      if (b.item.gridBefore === a.item.title) return 1;
      if (a.item.latest !== b.item.latest) return a.item.latest ? -1 : 1;
      if (!a.item.date && !b.item.date) return 0;
      if (!a.item.date) return 1;
      if (!b.item.date) return -1;
      return new Date(b.item.date) - new Date(a.item.date);
    });

    function caseStudyPath(item) {
      if (item.page) return item.page;
      return item.title === "Arohi: Disaster Management Interface"
        ? "case-studies/arohi.html"
        : item.title.indexOf("ruti") !== -1
          ? "case-studies/sruti.html"
          : item.title === "Suchalak: Better Navigation"
            ? "case-studies/suchalak.html"
            : item.title === "Sagarm: Effect of Ocean Acidification"
              ? "case-studies/sagarm.html"
              : item.title === "What fragrances do college students prefer?"
                ? "case-studies/fragrance.html"
                : item.url;
    }

    function renderProject(project, index) {
      var item = project.item;
      var entry = el("article", "project-entry");
      entry.dataset.category = project.category;
      entry.dataset.index = index;
      var path = caseStudyPath(item);
      var card = el(path ? "a" : "div", "project-card timeline-card");
      if (path) {
        card.href = path;
        if (path === item.url) {
          card.target = "_blank";
          card.rel = "noopener noreferrer";
        }
      }
      var media = el("div", "project-card__media");
      if (item.image) {
        var img = el("img");
        img.loading = "lazy";
        img.decoding = "async";
        img.alt = item.title || "Project";
        img.width = 800;
        img.height = 500;
        img.src = encodePath(item.image);
        media.appendChild(img);
      } else {
        var mediaPlaceholder = el("span", "project-card__media-placeholder");
        mediaPlaceholder.textContent = item.title || "Project";
        media.appendChild(mediaPlaceholder);
      }
      card.appendChild(media);
      var content = el("div", "project-card__content");
      var meta = el("div", "project-card__meta");
      var category = el("span");
      category.textContent = item.cardLabel || project.filters[0];
      var projectStatus = item.status || "Completed";
      var status = el("span", "project-status project-status--" + String(projectStatus).toLowerCase().replace(/\s+/g, "-"));
      status.textContent = projectStatus;
      meta.appendChild(category);
      meta.appendChild(status);
      content.appendChild(meta);
      var title = el("h3", "project-card__title");
      title.textContent = item.title;
      content.appendChild(title);
      var description = el("p", "project-card__problem");
      description.textContent = item.problem || item.description || "";
      content.appendChild(description);
      var footer = el("div", "project-card__footer");
      var cta = el("span", "project-card__cta");
      cta.textContent = path ? "Open project" : "Project details coming soon";
      cta.innerHTML += ARROW_RIGHT;
      footer.appendChild(cta);
      content.appendChild(footer);
      card.appendChild(content);
      entry.appendChild(card);
      return entry;
    }

    var tabs = [
      { id: "all", label: "All" },
      { id: "ux", label: "UX" },
      { id: "ui", label: "UI" },
      { id: "dv", label: "Research & Data Visualization" },
      { id: "physical", label: "Physical Product" },
    ];
    var tabList = folder.querySelector(".folder__tabs");
    var tabPanel = panel;
    var cardsByCategory = {};
    tabs.forEach(function (tab, tabIndex) {
      var tabButton = el("button", "folder__tab");
      var tabId = "project-tab-" + tab.id;
      var panelId = "project-panel-" + tab.id;
      var count = projects.filter(function (project) {
        return tab.id === "all" || project.category === tab.id;
      }).length;
      tabButton.type = "button";
      tabButton.id = tabId;
      tabButton.dataset.category = tab.id;
      tabButton.setAttribute("role", "tab");
      tabButton.setAttribute("aria-controls", panelId);
      tabButton.setAttribute("aria-selected", tabIndex === 0 ? "true" : "false");
      tabButton.tabIndex = tabIndex === 0 ? 0 : -1;
      tabButton.innerHTML = "<span>" + tab.label + "</span><small>" + count + "</small>";
      tabList.appendChild(tabButton);
      cardsByCategory[tab.id] = [];
    });

    projects.forEach(function (project, index) {
      cardsByCategory.all.push(renderProject(project, index));
      cardsByCategory[project.category].push(renderProject(project, index));
    });

    tabs.forEach(function (tab, tabIndex) {
      var categoryPanel = el("div", "folder__content");
      categoryPanel.id = "project-panel-" + tab.id;
      categoryPanel.setAttribute("role", "tabpanel");
      categoryPanel.setAttribute("aria-labelledby", "project-tab-" + tab.id);
      categoryPanel.tabIndex = 0;
      categoryPanel.hidden = tabIndex !== 0;
      var cardGrid = el("div", "folder__grid");
      cardsByCategory[tab.id].forEach(function (card) {
        cardGrid.appendChild(card);
      });
      if (!cardsByCategory[tab.id].length) {
        var empty = el("p", "folder__empty");
        empty.textContent = "Projects for this folder are coming soon.";
        cardGrid.appendChild(empty);
      }
      categoryPanel.appendChild(cardGrid);
      tabPanel.appendChild(categoryPanel);
    });

    function activateTab(index, moveFocus) {
      var activeTab = tabs[index];
      tabList.querySelectorAll(".folder__tab").forEach(function (tabButton, tabIndex) {
        var active = tabIndex === index;
        tabButton.setAttribute("aria-selected", active ? "true" : "false");
        tabButton.tabIndex = active ? 0 : -1;
        tabButton.classList.toggle("is-active", active);
      });
      tabPanel.querySelectorAll(".folder__content").forEach(function (content) {
        content.hidden = content.id !== "project-panel-" + activeTab.id;
      });
      if (moveFocus) tabList.querySelectorAll(".folder__tab")[index].focus();
    }

    activateTab(0, false);
    tabList.addEventListener("click", function (event) {
      var button = event.target.closest(".folder__tab");
      if (!button) return;
      activateTab(tabs.findIndex(function (tab) {
        return tab.id === button.dataset.category;
      }), false);
    });
    tabList.addEventListener("keydown", function (event) {
      var buttons = Array.prototype.slice.call(tabList.querySelectorAll(".folder__tab"));
      var current = buttons.indexOf(document.activeElement);
      if (current === -1) return;
      var next = current;
      if (event.key === "ArrowRight") next = (current + 1) % buttons.length;
      if (event.key === "ArrowLeft") next = (current - 1 + buttons.length) % buttons.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = buttons.length - 1;
      if (next !== current) {
        event.preventDefault();
        activateTab(next, true);
      }
    });
  }

  // ---- Medium Articles ---------------------------------------------------
  function renderArticles() {
    var a = C.articles || {};
    setText("articles-heading", a.heading || "Latest from Medium");
    setText("articles-sub", a.subheading || "");
    var list = $("articles-list");
    if (!list) return;
    list.innerHTML = "";

    (a.items || []).forEach(function (item) {
      var card = el(item.url ? "a" : "div", "article-card");
      if (item.url) {
        card.href = item.url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
      }
      if (item.image) {
        var img = el("img", "article-card__image");
        img.loading = "lazy";
        img.decoding = "async";
        img.alt = item.title || "Medium article image";
        img.width = 800;
        img.height = 450;
        img.src = encodePath(item.image);
        card.appendChild(img);
      }
      var header = el("div", "article-card__header");
      var title = el("h3", "article-card__title");
      title.textContent = item.title || "Medium Article";
      header.appendChild(title);
      if (item.url) {
        var arrow = el("span", "arrow article-card__arrow");
        arrow.innerHTML = ARROW_RIGHT;
        header.appendChild(arrow);
      }
      card.appendChild(header);
      if (item.date) {
        var date = el("time", "article-card__meta");
        var parsedDate = new Date(item.date);
        if (!Number.isNaN(parsedDate.getTime())) {
          date.dateTime = parsedDate.toISOString();
          date.textContent = parsedDate.toLocaleDateString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric",
          });
        } else {
          date.textContent = item.date;
        }
        card.appendChild(date);
      }
      if (item.excerpt) {
        var excerpt = el("p", "article-card__excerpt");
        excerpt.textContent = item.excerpt;
        card.appendChild(excerpt);
      }
      var readLink = el("span", "article-card__read-link");
      readLink.textContent = "Read on Medium";
      card.appendChild(readLink);
      list.appendChild(card);
    });
  }

  function decodeHtml(html) {
    var parser = new DOMParser();
    var doc = parser.parseFromString(html || "", "text/html");
    return doc.body.textContent || "";
  }

  function normalizeExcerpt(html) {
    var parser = new DOMParser();
    var doc = parser.parseFromString(html || "", "text/html");
    var paragraph = doc.querySelector("p");
    if (paragraph && paragraph.textContent.trim()) {
      return paragraph.textContent.trim();
    }
    return doc.body.textContent.trim();
  }

  function fetchMediumFeed() {
    var a = C.articles || {};
    var feedUrl = a.feedUrl;
    if (!feedUrl || !window.fetch) return Promise.resolve();

    // Avoid attempting cross-origin RSS fetches from GitHub Pages or other
    // static-hosted origins that will be blocked by CORS. Only try live fetch
    // when running on localhost or a non-github origin.
    try {
      var host = window.location.hostname || "";
      if (host.indexOf("github.io") !== -1 || host === "") {
        return Promise.resolve();
      }
    } catch (e) {
      return Promise.resolve();
    }

    var proxies = [
      // prefer CORS proxy endpoints first; these may still fail depending on
      // availability, so fall back silently to the static items in content.js
      "https://api.allorigins.win/raw?url=" + encodeURIComponent(feedUrl),
      "https://api.allorigins.win/get?url=" + encodeURIComponent(feedUrl),
      feedUrl,
    ];

    function tryFetch(url) {
      return fetch(url, { mode: "cors", cache: "no-cache" })
        .then(function (response) {
          if (!response.ok) throw new Error("Fetch failed: " + response.status);
          return response.text().then(function (text) {
            if (url.indexOf("/get?") !== -1) {
              try {
                var json = JSON.parse(text);
                return json.contents || "";
              } catch (e) {
                throw new Error("Invalid JSON proxy response");
              }
            }
            return text;
          });
        })
        .then(function (text) {
          if (!text || text.indexOf("<rss") === -1) {
            throw new Error("Not RSS content");
          }
          return text;
        });
    }

    function parseFeed(xmlText) {
      var parser = new DOMParser();
      var xml = parser.parseFromString(xmlText, "application/xml");
      if (xml.querySelector("parsererror")) {
        throw new Error("Feed parse error");
      }
      var items = Array.prototype.slice.call(xml.querySelectorAll("item")).slice(0, 3);
      if (!items.length) throw new Error("No feed items found");
      return items.map(function (item) {
        var title = item.querySelector("title") ? decodeHtml(item.querySelector("title").textContent) : "Medium Article";
        var link = item.querySelector("link") ? decodeHtml(item.querySelector("link").textContent) : "";
        var excerpt = "";
        var desc = item.querySelector("description");
        if (desc) {
          excerpt = normalizeExcerpt(desc.textContent || desc.innerHTML);
        }
        if (!excerpt) {
          var content = item.querySelector("content\\:encoded");
          if (content) excerpt = normalizeExcerpt(content.textContent || content.innerHTML);
        }
        if (excerpt.length > 180) {
          excerpt = excerpt.slice(0, 180).trim() + "…";
        }
        return {
          title: title,
          url: link,
          date: item.querySelector("pubDate")
            ? item.querySelector("pubDate").textContent.trim()
            : "",
          excerpt: excerpt,
        };
      });
    }

    var attempt = proxies.reduce(function (promise, url) {
      return promise.catch(function () {
        return tryFetch(url);
      });
    }, Promise.reject());

    return attempt
      .then(function (xmlText) {
        var items = parseFeed(xmlText);
        if (items.length) {
          C.articles.items = items;
          renderArticles();
        }
      })
      .catch(function () {
        // Leave fallback content if live feed cannot be retrieved.
      });
  }
  function wireExperienceCarousel() {
    var track = $("experience-list");
    var prev = $("experience-prev");
    var next = $("experience-next");
    if (!track) return;

    function stepSize() {
      var item = track.querySelector(".timeline__item");
      if (!item) return track.clientWidth;
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return item.getBoundingClientRect().width + gap;
    }

    function update() {
      var maxScroll = track.scrollWidth - track.clientWidth - 2;
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= maxScroll;
    }

    if (prev) {
      prev.addEventListener("click", function () {
        track.scrollBy({ left: -stepSize(), behavior: "smooth" });
      });
    }
    if (next) {
      next.addEventListener("click", function () {
        track.scrollBy({ left: stepSize(), behavior: "smooth" });
      });
    }
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }
  function wireExperienceCarousel() {
    var track = $("experience-list");
    var prev = $("experience-prev");
    var next = $("experience-next");
    if (!track) return;

    function stepSize() {
      var item = track.querySelector(".timeline__item");
      if (!item) return track.clientWidth;
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return item.getBoundingClientRect().width + gap;
    }

    function update() {
      var maxScroll = track.scrollWidth - track.clientWidth - 2;
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= maxScroll;
    }

    if (prev) {
      prev.addEventListener("click", function () {
        track.scrollBy({ left: -stepSize(), behavior: "smooth" });
      });
    }
    if (next) {
      next.addEventListener("click", function () {
        track.scrollBy({ left: stepSize(), behavior: "smooth" });
      });
    }
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }
  function renderExperience() {
    var ex = C.experience || {};
    setText("experience-heading", ex.heading || "My Experience");
    var list = $("experience-list");
    if (!list) return;
    list.innerHTML = "";
    (ex.items || []).forEach(function (item) {
      var li = el("li", "timeline__item");
      var date = el("time", "timeline__date");
      date.textContent = item.duration || "[Add dates]";
      li.appendChild(date);
      var details = el("div", "timeline__content");
      var marker = el("span", "timeline__marker");
      var dot = el("span", "timeline__dot" + (item.current ? " timeline__dot--filled" : ""));
      marker.setAttribute("aria-hidden", "true");
      marker.appendChild(dot);
      details.appendChild(marker);
      var role = el("h3", "timeline__role");
      role.innerHTML =
        escapeHtml(item.role || "") +
        (item.org ? ' <span class="at">@' + escapeHtml(item.org) + "</span>" : "");
      details.appendChild(role);
      var orgLocation = el("p", "timeline__organization");
      var initials = el("span", "timeline__initial");
      initials.setAttribute("aria-hidden", "true");
      initials.textContent = (item.org || "?").trim().charAt(0).toUpperCase();
      var organizationName = el("span");
      organizationName.textContent = item.org || "[Organization]";
      var location = el("span");
      location.textContent = item.location || "[Location]";
      orgLocation.appendChild(initials);
      orgLocation.appendChild(organizationName);
      orgLocation.appendChild(location);
      details.appendChild(orgLocation);
      var descriptions = Array.isArray(item.description)
        ? item.description.filter(Boolean)
        : item.description
          ? [item.description]
          : [];
      var bulletList = el("ul", "timeline__desc-list");
      var bucketSize = Math.ceil(descriptions.length / 3);
      for (var i = 0; i < 3; i++) {
        var bullet = el("li", "timeline__desc-item");
        var bulletText = descriptions
          .slice(i * bucketSize, (i + 1) * bucketSize)
          .join(" ");
        bullet.textContent = bulletText || "[Action] resulting in [measurable outcome]";
        bulletList.appendChild(bullet);
      }
      details.appendChild(bulletList);
      li.appendChild(details);
      list.appendChild(li);
    });
  }

  // ---- Education --------------------------------------------------------
  function renderEducation() {
    var ed = C.education || {};
    setText("education-heading", ed.heading || "My Education");
    var list = $("education-list");
    if (!list) return;
    list.innerHTML = "";
    (ed.items || []).forEach(function (item) {
      var li = el("li", "timeline__item");
      li.appendChild(
        el("span", "timeline__dot" + (item.current ? " timeline__dot--filled" : ""))
      );
      var headingRow = el("div", "edu__heading-row");
      if (item.degree) {
        var degree = el("p", "edu__degree");
        degree.textContent = item.degree;
        headingRow.appendChild(degree);
      }
      if (item.institute) {
        var institute = el("h3", "timeline__role edu__institute");
        institute.textContent = item.institute;
        headingRow.appendChild(institute);
      }
      var meta = el("p", "edu__meta");
      meta.textContent = [item.period, item.location].filter(Boolean).join(" · ");
      if (meta.textContent) headingRow.appendChild(meta);
      li.appendChild(headingRow);
      var coursework = el("ul", "education-coursework");
      coursework.setAttribute("aria-label", "Selected coursework");
      (item.coursework || ["[Add selected coursework]"]).forEach(function (course) {
        var chip = el("li", "project-tags__item");
        chip.textContent = course;
        coursework.appendChild(chip);
      });
      li.appendChild(coursework);
      if (item.program) {
        var prog = el("p", "edu__program");
        prog.textContent = item.program;
        li.appendChild(prog);
      }
      list.appendChild(li);
    });
    setupEducationTimeline(list);
  }

  function setupEducationTimeline(list) {
    var dots = list.querySelectorAll(".timeline__dot");
    if (!dots.length) return;

    function measureLine() {
      var listTop = list.getBoundingClientRect().top;
      var firstDot = dots[0].getBoundingClientRect();
      var lastDot = dots[dots.length - 1].getBoundingClientRect();
      var lineTop = firstDot.top + firstDot.height / 2 - listTop;
      var lineHeight = Math.max(
        0,
        lastDot.top + lastDot.height / 2 - firstDot.top - firstDot.height / 2
      );

      list.style.setProperty("--timeline-line-top", lineTop + "px");
      list.style.setProperty("--timeline-line-height", lineHeight + "px");
    }
    measureLine();

    if (!("IntersectionObserver" in window)) {
      list.classList.add("is-animated");
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        list.classList.toggle("is-animated", entries[0].isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(list);
  }

  // ---- Books -------------------------------------------------------------
  function renderBooks() {
    var books = C.books || {};
    var description = $("books-description");
    if (!description) return;
    description.innerHTML = "";
    (books.description || []).forEach(function (paragraphText) {
      var paragraph = el("p", "section-subtitle");
      paragraph.textContent = paragraphText;
      description.appendChild(paragraph);
    });
  }

  // ---- Fashion ----------------------------------------------------------
  // Encode each path segment so file names with spaces/special chars
  // (e.g. "PXL_...~2.jpg") resolve correctly on GitHub Pages.
  function encodePath(path) {
    return String(path || "")
      .split("/")
      .map(function (seg) {
        return encodeURIComponent(seg);
      })
      .join("/");
  }

  function buildOutfit(photo) {
    var fig = el("figure", "outfit");
    var img = el("img");
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = photo.alt || "Outfit";
    img.width = 280;
    img.height = 410;
    img.draggable = false;
    img.src = encodePath(photo.image);
    fig.appendChild(img);
    return fig;
  }

  function buildBookCover(book) {
    var figure = el("figure", "book-cover");
    if (book.image) {
      var img = el("img");
      img.loading = "lazy";
      img.decoding = "async";
      img.alt = book.title || "Book cover";
      img.width = 180;
      img.height = 260;
      img.draggable = false;
      img.src = encodePath(book.image);
      figure.appendChild(img);
    } else {
      var placeholder = el("div", "book-cover__placeholder");
      placeholder.setAttribute("role", "img");
      placeholder.setAttribute("aria-label", book.title || "Book cover placeholder");
      var label = el("span");
      label.textContent = "Add cover image";
      placeholder.appendChild(label);
      figure.appendChild(placeholder);
    }
    return figure;
  }

  function shuffleArray(array) {
    var shuffled = array.slice();
    for (var i = shuffled.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = shuffled[i];
      shuffled[i] = shuffled[j];
      shuffled[j] = temp;
    }
    return shuffled;
  }

  function renderFashion() {
    var f = C.fashion || {};
    setText("fashion-heading", f.heading);
    setText("fashion-greeting", f.greeting);
    var about = $("fashion-about");
    if (about) {
      about.innerHTML = "";
      (f.paragraphs || []).forEach(function (text) {
        var paragraph = el("p", "fashion__paragraph");
        appendFormattedText(paragraph, text);
        about.appendChild(paragraph);
      });
    }
    var aboutImageHolder = $("fashion-image-holder");
    if (aboutImageHolder) {
      aboutImageHolder.innerHTML = "";
      if (f.aboutImage) {
        var aboutImage = el("img");
        aboutImage.loading = "lazy";
        aboutImage.decoding = "async";
        aboutImage.alt = f.aboutImageAlt || "About me";
        aboutImage.width = 873;
        aboutImage.height = 1082;
        aboutImage.src = encodePath(f.aboutImage);
        aboutImage.addEventListener("error", function () {
          aboutImageHolder.innerHTML = "";
          var imagePlaceholder = el("span", "fashion__image-placeholder");
          imagePlaceholder.textContent = "Add your photo";
          imagePlaceholder.setAttribute("role", "img");
          imagePlaceholder.setAttribute("aria-label", "Photo placeholder");
          aboutImageHolder.appendChild(imagePlaceholder);
        });
        aboutImageHolder.appendChild(aboutImage);
      } else {
        var imagePlaceholder = el("span", "fashion__image-placeholder");
        imagePlaceholder.textContent = "Add your photo";
        imagePlaceholder.setAttribute("role", "img");
        imagePlaceholder.setAttribute("aria-label", "Photo placeholder");
        aboutImageHolder.appendChild(imagePlaceholder);
      }
    }
    setText("fashion-books-heading", f.booksHeading);
    setText("fashion-sub", f.subheading);
    setText("fashion-outfit-intro", f.outfitIntro);
    var bookScroller = $("book-scroller");
    if (bookScroller) {
      bookScroller.innerHTML = "";
      var books = f.books || [];
      var bookTrack = el("div", "book-track");
      books.forEach(function (book) {
        bookTrack.appendChild(buildBookCover(book));
      });
      bookScroller.appendChild(bookTrack);
      setupCarousel(
        bookScroller,
        bookTrack,
        books.length,
        1,
        ".book-cover",
        "book-scroller--manual"
      );
    }

    var scroller = $("outfit-scroller");
    if (!scroller) return;

    var photos = shuffleArray(f.photos || []);
    scroller.innerHTML = "";

    var track = el("div", "outfit-track");
    photos.forEach(function (photo) {
      track.appendChild(buildOutfit(photo));
    });
    scroller.appendChild(track);

    setupCarousel(
      scroller,
      track,
      photos.length,
      -1,
      ".outfit",
      "outfit-scroller--manual"
    );
  }

  function appendFormattedText(target, text) {
    var parsed = new DOMParser().parseFromString(String(text || ""), "text/html");

    function appendNodes(source, destination) {
      Array.prototype.forEach.call(source.childNodes, function (node) {
        if (node.nodeType === Node.TEXT_NODE) {
          destination.appendChild(document.createTextNode(node.nodeValue));
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          var tagName = node.tagName.toLowerCase();
          if (tagName === "strong" || tagName === "em") {
            var formatted = document.createElement(tagName);
            appendNodes(node, formatted);
            destination.appendChild(formatted);
          } else {
            appendNodes(node, destination);
          }
        }
      });
    }

    appendNodes(parsed.body, target);
  }

  // ---- Auto-moving carousel --------------------------------------------
  function setupCarousel(
    scroller,
    track,
    originalCount,
    direction,
    cardSelector,
    manualClass,
    manualOnly
  ) {
    if (!track.children.length) return;

    var reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Reduced-motion / no-JS-animation fallback: plain manual scroll.
    if (reduceMotion || manualOnly) {
      scroller.classList.add(manualClass);
      return;
    }

    // Duplicate the set so we can loop seamlessly.
    var originals = Array.prototype.slice.call(track.children);
    originals.forEach(function (node) {
      track.appendChild(node.cloneNode(true));
    });

    var NORMAL_SPEED = 45; // px per second
    var SLOW_SPEED = 4; // px per second while hovering an image
    var targetSpeed = NORMAL_SPEED;
    var currentSpeed = NORMAL_SPEED;

    var offset = 0;
    var loopWidth = 0;
    var lastTime = null;
    var hasMeasured = false;

    function measure() {
      // Distance from the first item to its duplicate = one full loop.
      var dup = track.children[originalCount];
      loopWidth = dup ? dup.offsetLeft : track.scrollWidth / 2;
      if (!hasMeasured) {
        offset = direction > 0 ? -loopWidth : 0;
        hasMeasured = true;
      }
    }
    measure();
    window.addEventListener("resize", measure);

    function pointerIsOnCard(target) {
      return target.closest && target.closest(cardSelector);
    }

    // Slow down drastically while hovering a gallery card.
    scroller.addEventListener("pointerenter", function (e) {
      if (pointerIsOnCard(e.target)) {
        targetSpeed = SLOW_SPEED;
      }
    });
    scroller.addEventListener(
      "pointerover",
      function (e) {
        targetSpeed = pointerIsOnCard(e.target) ? SLOW_SPEED : NORMAL_SPEED;
      }
    );
    scroller.addEventListener("pointerout", function (e) {
      if (!e.relatedTarget || !scroller.contains(e.relatedTarget)) {
        targetSpeed = NORMAL_SPEED;
      }
    });
    scroller.addEventListener("pointerleave", function () {
      targetSpeed = NORMAL_SPEED;
    });

    // Pause entirely when the tab is hidden to avoid a jump on return.
    var paused = document.hidden;
    var inViewport = !("IntersectionObserver" in window);
    var animationFrame = 0;
    var running = false;
    document.addEventListener("visibilitychange", function () {
      paused = document.hidden;
      if (paused) stop();
      else start();
    });

    function frame(now) {
      if (!running || paused || !inViewport) {
        stop();
        return;
      }

      if (lastTime == null) lastTime = now;
      var dt = (now - lastTime) / 1000;
      lastTime = now;

      // Ease current speed toward the target for a smooth slow-down.
      currentSpeed += (targetSpeed - currentSpeed) * Math.min(1, dt * 6);

      if (!paused && loopWidth > 0) {
        offset += direction * currentSpeed * dt;
        if (direction > 0 && offset >= 0) offset -= loopWidth;
        if (direction < 0 && offset <= -loopWidth) offset += loopWidth;
        track.style.transform = "translate3d(" + offset + "px, 0, 0)";
      }
      animationFrame = requestAnimationFrame(frame);
    }

    function start() {
      if (running || paused || !inViewport) return;
      running = true;
      lastTime = null;
      animationFrame = requestAnimationFrame(frame);
    }

    function stop() {
      if (!running) return;
      running = false;
      cancelAnimationFrame(animationFrame);
      lastTime = null;
    }

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        inViewport = entries[0].isIntersecting;
        if (inViewport) start();
        else stop();
      });
      observer.observe(scroller);
    }
    start();
  }

  // ---- Connect ----------------------------------------------------------
  function renderConnect() {
    var c = C.connect || {};
    setText(
      "connect-heading",
      c.heading || "Hiring for UX or information design? Let's talk."
    );
    var email = $("connect-email");
    if (email && c.email) {
      email.textContent = c.email;
      email.href = "mailto:" + c.email;
    }
    var list = $("connect-links");
    if (!list) return;
    list.innerHTML = "";
    var links = (c.links || []).slice();
    var resumeLink = {
      label: "Resume",
      url: (C.header && C.header.resumeFile) || "assets/resume.pdf",
    };
    var linkedinIndex = links.findIndex(function (link) {
      return link.label === "LinkedIn";
    });
    links.splice(linkedinIndex < 0 ? 0 : linkedinIndex + 1, 0, resumeLink);
    var linkOrder = { LinkedIn: 0, Resume: 1, "Medium Articles": 2 };
    links.sort(function (a, b) {
      var aOrder = linkOrder[a.label] === undefined ? 3 : linkOrder[a.label];
      var bOrder = linkOrder[b.label] === undefined ? 3 : linkOrder[b.label];
      return aOrder - bOrder;
    });
    links.forEach(function (link) {
      if (!link.url) return;
      var li = el("li");
      var a = el("a", "connect__link");
      a.href = link.url;
      if (/^https?:/i.test(link.url) || link.url.toLowerCase().endsWith(".pdf")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      var label = el("span");
      label.textContent = link.label;
      if (link.label === "Resume") {
        var newTabNote = el("span", "visually-hidden");
        newTabNote.textContent = "(opens in a new tab)";
        label.appendChild(newTabNote);
      }
      var arrow = el("span", "arrow");
      arrow.innerHTML = ARROW_DIAG;
      a.appendChild(label);
      a.appendChild(arrow);
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  // ---- Footer note ------------------------------------------------------
  function renderFooter() {
    var name = ((C.hero && C.hero.name) || "").replace(/^I am\s+/i, "");
    var year = new Date().getFullYear();
    setText(
      "footer-text",
      "© " + year + (name ? " " + name : "") + ". All rights reserved."
    );
  }

  // ---- Active section navigation ---------------------------------------
  function setupMobileNavigation() {
    var toggle = document.querySelector(".nav-toggle");
    var navigation = document.querySelector(".primary-nav");
    if (!toggle || !navigation) return;

    function closeMenu() {
      navigation.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    }

    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      navigation.classList.toggle("is-open", !isOpen);
      toggle.setAttribute("aria-expanded", String(!isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    });
    navigation.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) closeMenu();
    });
  }

  function setupActiveNavigation() {
    var links = Array.prototype.slice.call(
      document.querySelectorAll('.icon-nav__link[data-section]')
    );
    if (!links.length) return;

    function setActiveLink(sectionId) {
      links.forEach(function (link) {
        if (link.hash.slice(1) === sectionId) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    var sections = links
      .map(function (link) {
        return document.getElementById(link.hash.slice(1));
      })
      .filter(Boolean);
    if (!sections.length) return;

    if (!("IntersectionObserver" in window)) {
      function updateActiveLink() {
        var focusY = window.innerHeight / 2;
        var current = sections.find(function (section) {
          var bounds = section.getBoundingClientRect();
          return bounds.top <= focusY && bounds.bottom > focusY;
        });
        setActiveLink(current ? current.id : "");
      }
      window.addEventListener("scroll", updateActiveLink, { passive: true });
      window.addEventListener("resize", updateActiveLink);
      updateActiveLink();
      return;
    }

    var visibleSections = new Set();
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            visibleSections.add(entry.target);
          } else {
            visibleSections.delete(entry.target);
          }
        });

        var focusY = window.innerHeight / 2;
        var current = Array.from(visibleSections).sort(function (a, b) {
          return (
            Math.abs(a.getBoundingClientRect().top - focusY) -
            Math.abs(b.getBoundingClientRect().top - focusY)
          );
        })[0];
        setActiveLink(current ? current.id : "");
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  // ---- Scroll reveal ----------------------------------------------------
  function setupReveal() {
    var selectors = [
      ".hero__text",
      ".hero__art",
      ".section-title",
      ".capability-section .tag-group",
      ".tag",
      ".project-entry",
      ".article-card",
      ".metric",
      ".timeline__item",
      ".fashion__heading",
      ".connect__link",
    ];
    var els = [];
    selectors.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (node) {
        node.classList.add("reveal");
        els.push(node);
      });
    });

    if (!("IntersectionObserver" in window)) {
      els.forEach(function (n) {
        n.classList.add("is-visible");
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry, i) {
          if (entry.isIntersecting) {
            setTimeout(function () {
              entry.target.classList.add("is-visible");
            }, Math.min(i, 6) * 50);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach(function (n) {
      io.observe(n);
    });
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function init() {
    renderMeta();
    renderHeader();
    renderHero();
    renderExpertise();
    renderProjects();
    renderArticles();
    fetchMediumFeed();
    renderExperience();
    wireExperienceCarousel();
    renderEducation();
    renderBooks();
    renderFashion();
    renderConnect();
    renderFooter();
    setupMobileNavigation();
    setupActiveNavigation();
    setupReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

/* =====================================================================
   BEYOND BORDERS — Rendering & interaction logic
   Reads window.PORTFOLIO_CONTENT (content.js) and window.PORTFOLIO_MAP
   (assets/maps/world-map.js). Edit content in content.js, not here.
   Vanilla JavaScript, no dependencies, works from file:// and static hosts.
   ===================================================================== */
(function () {
  "use strict";

  var C = window.PORTFOLIO_CONTENT;
  if (!C) { console.warn("content.js did not load."); return; }

  var SVGNS = "http://www.w3.org/2000/svg";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- tiny DOM helpers ---------- */
  function h(tag, attrs, children) {
    var node = document.createElement(tag);
    setAttrs(node, attrs);
    append(node, children);
    return node;
  }
  function s(tag, attrs, children) {
    var node = document.createElementNS(SVGNS, tag);
    setAttrs(node, attrs);
    append(node, children);
    return node;
  }
  function setAttrs(node, attrs) {
    if (!attrs) return;
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "text") node.textContent = v;
      else if (k === "class") node.setAttribute("class", v);
      else if (k.indexOf("on") === 0 && typeof v === "function") node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? "" : v);
    });
  }
  function append(node, children) {
    if (children === null || children === undefined || children === false) return;
    if (!Array.isArray(children)) children = [children];
    children.forEach(function (c) {
      if (c === null || c === undefined || c === false || c === "") return;
      node.appendChild(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c);
    });
  }
  function has(v) {
    if (v === null || v === undefined) return false;
    if (typeof v === "string") return v.trim() !== "";
    if (Array.isArray(v)) return v.length > 0;
    return true;
  }
  function setText(id, text) {
    var n = document.getElementById(id);
    if (!n) return;
    if (has(text)) n.textContent = text; else n.hidden = true;
  }
  function icon(name) {
    var paths = {
      arrow: "M3 8h10M9 4l4 4-4 4",
      open: "M5 3h8v8M13 3L4 12",
      down: "M8 3v10M4 9l4 4 4-4",
      mail: "M2 4h12v8H2zM2 4l6 5 6-5",
      link: "M6.5 9.5l3-3M7 4.5l1.2-1.2a2.5 2.5 0 013.5 3.5L10.5 8M9 11.5l-1.2 1.2a2.5 2.5 0 01-3.5-3.5L5.5 8",
      book: "M8 4.3C6.3 3.1 4.2 2.8 2 3.4v9c2.2-.6 4.3-.3 6 .9 1.7-1.2 3.8-1.5 6-.9v-9c-2.2-.6-4.3-.3-6 .9zM8 4.3v9",
      globe: "M8 2a6 6 0 100 12A6 6 0 008 2zM2 8h12M8 2c-2.2 2-2.2 10 0 12M8 2c2.2 2 2.2 10 0 12",
      chart: "M2 2.5V14h11.5M5 11.5V9M8 11.5V6.5M11 11.5V8M4.5 6.5l3-2.5 2.5 1.5 3-3",
      people: "M6 7.2a2.1 2.1 0 100-4.2 2.1 2.1 0 000 4.2zM2 13.5c0-2.3 1.8-4.1 4-4.1s4 1.8 4 4.1M10.6 3.2a2 2 0 010 3.9M12 9.6c1.2.5 2 1.8 2 3.4",
      linkedin: "M3 2.5h10a.5.5 0 01.5.5v10a.5.5 0 01-.5.5H3a.5.5 0 01-.5-.5V3a.5.5 0 01.5-.5zM5.3 7v4.3M5.3 5v.01M7.8 11.3V7M7.8 8.9c0-1.1.8-1.9 1.7-1.9s1.6.6 1.6 1.8v2.5",
      doc: "M4 1.5h5.5l3 3v10H4zM9.5 1.5v3h3M6.2 8h4.6M6.2 10.5h4.6",
      download: "M8 2.5v8M4.5 7.5L8 11l3.5-3.5M3 13.5h10",
      expand: "M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10",
      up: "M4 10l4-4 4 4",
      pin: "M8 14s4.5-4.1 4.5-7.6a4.5 4.5 0 00-9 0C3.5 9.9 8 14 8 14zM8 8.2a1.7 1.7 0 100-3.4 1.7 1.7 0 000 3.4z",
      hand: "M8 3.4c-.8-1.3-3-1-3 .7 0 1.3 1.6 2.2 3 3.1 1.4-.9 3-1.8 3-3.1 0-1.7-2.2-2-3-.7zM1.8 10h2.4l2.3 1.2h2.6a.9.9 0 010 1.8H6.6M4.2 13.6h6.3l3.4-2.5a.9.9 0 00-1.1-1.4L10.6 11"
    };
    return s("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false" },
      s("path", { d: paths[name], fill: "none", stroke: "currentColor", "stroke-width": "1.5", "stroke-linecap": "round", "stroke-linejoin": "round" }));
  }

  /* ---------- evidence registry (stable ids → detail windows) ---------- */
  var REG = {};
  (C.projects || []).forEach(function (p) {
    if (p.published) REG[p.id] = { kind: "project", item: p, section: "projects",
      label: p.title };
  });
  (C.experiences || []).forEach(function (e) {
    if (e.published) REG[e.id] = { kind: "experience", item: e, section: "journey",
      label: e.shortName || e.organisation };
  });
  function evidenceLabel(id) { return REG[id] ? REG[id].label : ""; }

  /* Button that opens an evidence window, or plain text if unavailable. */
  function evidenceControl(ref, className) {
    var id = typeof ref === "string" ? ref : ref.id;
    var label = typeof ref === "string" ? "" : ref.label;
    if (id && REG[id]) {
      return h("button", { type: "button", class: className || "text-link", "data-open": id },
        [REG[id].label, icon("arrow")]);
    }
    if (has(label)) return h("span", { class: "plain-evidence", text: label });
    return null;
  }

  /* =================================================================
     RENDERING
     ================================================================= */
  function renderMeta() {
    if (has(C.site.title)) document.title = C.site.title;
    var desc = $('meta[name="description"]');
    if (desc && has(C.site.description)) desc.setAttribute("content", C.site.description);
    if (has(C.site.canonicalUrl)) {
      document.head.appendChild(h("link", { rel: "canonical", href: C.site.canonicalUrl }));
      document.head.appendChild(h("meta", { property: "og:url", content: C.site.canonicalUrl }));
    }
    if (has(C.site.ogImage)) document.head.appendChild(h("meta", { property: "og:image", content: C.site.ogImage }));
    // header brand (markup has the same text as a no-JS fallback)
    if (has(C.site.brand)) setText("navBrandName", C.site.brand);
    var suffix = $("#navBrandSuffix");
    if (has(C.site.brandSuffix)) suffix.textContent = " \u2014 " + C.site.brandSuffix; else suffix.hidden = true;
  }

  function renderHero() {
    var P = C.profile, H = C.hero;
    setText("heroInstitution", P.institution + " · " + P.degree);
    setText("heroName", P.name);
    setText("heroIdentity", P.identity);
    setText("heroFocus", P.focusLine);
    setText("heroStatement", has(P.statement) ? "\u201C" + P.statement + "\u201D" : "");

    heroSlideshow(H.slideshow || {});

    var actions = $("#heroActions");
    actions.appendChild(h("a", { class: "btn btn--teal", href: H.primaryAction.target, "data-nav": "" },
      [H.primaryAction.label, icon("down")]));
    if (C.contact.cv && has(C.contact.cv.href)) {
      actions.appendChild(h("a", { class: "btn btn--ghost-light", href: C.contact.cv.href, target: "_blank", rel: "noopener" },
        [H.secondaryAction.label, h("span", { class: "visually-hidden", text: " (PDF, opens in a new tab)" })]));
    }

    var list = $("#heroMetrics");
    (C.metrics || []).forEach(function (m) {
      list.appendChild(h("li", { class: "metric reveal" }, [
        has(m.icon) ? h("span", { class: "metric__icon" }, icon(m.icon)) : null,
        h("span", { class: "metric__value", text: m.value }),
        h("span", { class: "metric__label", text: m.label })
      ]));
    });
    buildGlobe($("#heroGlobe"));
  }

  /* =================================================================
     HERO BACKGROUND SLIDESHOW
     Two stacked photo layers crossfade inside #heroMedia (decorative,
     aria-hidden); the navy overlay (::after) stays above them. ONE
     requestAnimationFrame clock (`elapsed`) drives the photo change, the
     progress bar and the counter, so they cannot drift apart. The clock
     only runs while playing, the tab is visible and the Hero is on screen;
     pausing keeps `elapsed`, so playback resumes from the same point.
     The next photo is preloaded and decoded before it is shown; if it is
     not ready when the interval ends, the current photo is held.
     Ken Burns: each photo starts at `zoomFrom` (≈1.1) and eases out to 1
     over its display time plus the crossfade. The scale is computed from
     the same clock (`T` = active time), so pausing freezes the zoom too,
     and the outgoing photo keeps zooming while the next one fades in.
     Reduced motion: no autoplay, no fade, no zoom; Play still works manually.
     ================================================================= */
  function heroSlideshow(cfg) {
    var media = $("#heroMedia"), ctrl = $("#heroSlideCtrl");
    var slides = (cfg.slides || []).filter(function (x) { return x && has(x.src); });
    if (!slides.length) { media.hidden = true; return; }
    media.classList.add("has-photo");
    media.style.setProperty("--overlay", cfg.overlay != null ? cfg.overlay : 0.9);
    var interval = Math.max(1000, +cfg.interval || 3000);
    var fade = reduceMotion ? 0 : Math.max(0, +cfg.transition || 600);
    var Z = reduceMotion ? 1 : Math.min(1.2, Math.max(1, +cfg.zoomFrom || 1));
    var kbDur = interval + fade, T = 0; // T = active slideshow time (ms)
    media.style.setProperty("--slide-fade", fade + "ms");

    var urls = slides.map(function (x) { return assetURL(x.src); });
    var mq = window.matchMedia("(max-width: 720px)");
    function focal(i) { var x = slides[i]; return (mq.matches && x.focalPointMobile) || x.focalPoint || "50% 50%"; }

    var layers = [0, 1].map(function () {
      var el = h("div", { class: "hero__slide" });
      media.insertBefore(el, media.firstChild);
      return { el: el, idx: -1 };
    });
    function paint(layer, i) {
      layer.idx = i; layer.start = T;
      layer.el.style.backgroundImage = 'url("' + urls[i] + '")';
      layer.el.style.backgroundPosition = layer.el.style.transformOrigin = focal(i); // zoom settles on the focal point
    }
    function onMQ() { layers.forEach(function (l) { if (l.idx > -1) l.el.style.backgroundPosition = l.el.style.transformOrigin = focal(l.idx); }); }
    if (mq.addEventListener) mq.addEventListener("change", onMQ); else if (mq.addListener) mq.addListener(onMQ);

    var ready = {};               // index -> true once loaded + decoded
    function preload(i) {
      if (ready[i] || ready[i] === false) return;
      ready[i] = false;
      var img = new Image();
      var done = function () { ready[i] = true; };
      img.onload = function () { if (img.decode) img.decode().then(done, done); else done(); };
      img.onerror = function () { ready[i] = "error"; };
      img.src = urls[i];
    }

    var front = layers[0], back = layers[1], cur = 0;
    paint(front, 0); front.el.classList.add("is-shown");
    preload(0);
    if (slides.length < 2) return; // a single photo: still image, no controls

    var n = slides.length, pad = function (k) { return (k < 10 ? "0" : "") + k; };
    var bar = $("#heroSlideBar"), num = $("#heroSlideNum"), btn = $("#heroSlideToggle");
    $("#heroSlideTotal").textContent = pad(n);
    ctrl.hidden = false;

    var elapsed = 0, playing = !reduceMotion, tabVisible = !document.hidden, inView = true;
    var raf = 0, last = 0, fadeTimer = 0;

    function zoom() {
      if (Z === 1) return;
      layers.forEach(function (l) {
        if (l.idx < 0) return;
        var p = Math.min(1, (T - l.start) / kbDur), e = 1 - Math.pow(1 - p, 1.6); // gentle ease-out
        l.el.style.transform = "scale(" + (Z - (Z - 1) * e).toFixed(4) + ")";
      });
    }
    function render() {
      zoom();
      bar.style.transform = "scaleX(" + Math.min(1, elapsed / interval).toFixed(4) + ")";
      num.textContent = pad(cur + 1);
    }
    function nextIndex() {
      var j = (cur + 1) % n, guard = 0;
      while (ready[j] === "error" && guard++ < n) j = (j + 1) % n; // skip a missing file
      return j;
    }
    function show(j) {
      // back layer gets the new photo on top, fades in; the old one stays solid underneath
      clearTimeout(fadeTimer);
      paint(back, j);
      back.el.classList.remove("is-shown");
      back.el.style.zIndex = 2; front.el.style.zIndex = 1;
      void back.el.offsetWidth; // commit opacity 0 before fading in
      back.el.classList.add("is-shown");
      var old = front; front = back; back = old;
      fadeTimer = setTimeout(function () { back.el.classList.remove("is-shown"); }, fade + 50);
      cur = j; elapsed = 0;
      preload(nextIndex());
      render();
    }
    function active() { return playing && tabVisible && inView; }
    function tick(t) {
      raf = 0;
      if (!active()) { last = 0; return; }
      if (last) { var dt = Math.min(t - last, 100); elapsed += dt; T += dt; } // cap gaps (e.g. after a stall) so it never skips a photo
      last = t;
      if (elapsed >= interval) {
        var j = nextIndex();
        if (ready[j] === true) show(j); else { elapsed = interval; preload(j); }
      }
      render();
      raf = requestAnimationFrame(tick);
    }
    function sync() {
      if (active() && !raf) { last = 0; raf = requestAnimationFrame(tick); }
      if (!active() && raf) { cancelAnimationFrame(raf); raf = 0; last = 0; }
    }
    function setPlaying(p) {
      playing = p;
      btn.classList.toggle("is-paused", !p);
      btn.setAttribute("aria-label", (p ? "Pause" : "Play") + " background slideshow");
      sync();
    }
    btn.addEventListener("click", function () { setPlaying(!playing); });
    document.addEventListener("visibilitychange", function () { tabVisible = !document.hidden; sync(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { inView = es[0].isIntersecting; sync(); }).observe($("#home"));
    }
    preload(nextIndex());
    render();
    setPlaying(playing);
    // test/debug hook (read-only state)
    media._slideState = function () { return { index: cur, elapsed: elapsed, T: T, playing: playing, active: active(), ready: ready }; };
  }

  /* Split plain text into text nodes and <strong class="prose-stat"> for each exact
     phrase listed in `phrases` (no HTML parsing of content). */
  function emphasise(str, phrases) {
    var out = [], rest = str;
    var list = (phrases || []).filter(has);
    while (rest) {
      var best = -1, hit = "";
      list.forEach(function (ph) {
        var i = rest.indexOf(ph);
        if (i !== -1 && (best === -1 || i < best)) { best = i; hit = ph; }
      });
      if (best === -1) { out.push(rest); break; }
      if (best > 0) out.push(rest.slice(0, best));
      out.push(h("strong", { class: "prose-stat", text: hit }));
      rest = rest.slice(best + hit.length);
    }
    return out;
  }

  function renderAbout() {
    var A = C.about;
    setText("aboutLabel", A.label);
    setText("aboutHeading", A.heading);
    var body = $("#aboutBody");
    // profile card: portrait + the four facts as one block
    var aside = h("div", { class: "about__aside about__card reveal" });
    if (A.portrait && has(A.portrait.src)) {
      aside.appendChild(h("figure", { class: "about__portrait" },
        h("img", { src: A.portrait.src, alt: A.portrait.alt || C.profile.displayName, loading: "lazy", decoding: "async" })));
    }
    var dl = h("dl", { class: "facts" });
    (A.facts || []).forEach(function (f) {
      dl.appendChild(h("div", null, [h("dt", { text: f.term }), h("dd", { text: f.value })]));
    });
    aside.appendChild(dl);
    /* Areas of focus: its own full-width row beneath both columns. */
    // light static tags on the section background (plain list, not interactive)
    var focus = has(A.focusAreas) ? h("div", { class: "about__focus reveal" }, [
      h("p", { class: "about__focus-label", id: "aboutFocusLabel", text: "Areas of Focus" }),
      h("ul", { class: "about__focus-list", "aria-labelledby": "aboutFocusLabel" },
        A.focusAreas.map(function (t) { return h("li", { text: t }); }))
    ]) : null;
    var heads = A.paragraphHeadings || [];
    var text = h("div", { class: "about__text reveal" }, A.paragraphs.map(function (p, i) {
      return h("div", { class: "about__block" }, [
        has(heads[i]) ? h("h3", { class: "about__subhead", text: heads[i] }) : null,
        h("p", null, emphasise(p, A.highlights))
      ]);
    }));
    if (A.quote && has(A.quote.text) && has(A.quote.attribution)) {
      text.appendChild(h("blockquote", { class: "about__quote" }, [
        h("p", { text: "\u201C" + A.quote.text + "\u201D" }),
        h("footer", { text: "— " + A.quote.attribution + (has(A.quote.role) ? ", " + A.quote.role : "") })
      ]));
    }
    body.appendChild(aside);
    body.appendChild(text);
    if (focus) body.appendChild(focus);
  }

  function renderProjects() {
    var S = C.projectsSection;
    setText("projectsLabel", S.label);
    setText("projectsHeading", S.heading);
    setText("projectsLead", S.statement);
    var grid = $("#projectGrid");
    var published = (C.projects || []).filter(function (p) { return p.published; });
    published.forEach(function (p) {
      // 16:9 preview: photographs fill the frame (cover); charts and slides are shown whole (contain)
      var media = p.image && has(p.image.src) ? h("div", { class: "project-card__media" + (p.image.fit === "contain" ? " project-card__media--contain" : "") },
        h("img", { src: assetURL(p.image.src), alt: p.image.alt || "", loading: "lazy", decoding: "async",
          style: has(p.image.position) ? "object-position:" + p.image.position : null })) : null;
      var tags = has(p.cardTags) ? p.cardTags : (p.skills || []).slice(0, 3);
      grid.appendChild(h("article", { class: "project-card reveal", "aria-labelledby": p.id + "-title" }, [
        media,
        h("div", { class: "project-card__body" }, [
          h("p", { class: "project-card__cat" }, [h("span", { class: "project-card__num", "aria-hidden": "true", text: p.number }), p.category]),
          h("h3", { class: "project-card__title", id: p.id + "-title", text: p.title }),
          has(p.summary) ? h("p", { class: "project-card__summary", text: p.summary }) : null,
          (has(p.course) || has(p.institution)) ? h("p", { class: "project-card__context" }, [
            has(p.course) ? h("strong", { text: p.course }) : null,
            has(p.institution) ? h("span", { text: p.institution }) : null
          ]) : null,
          tags.length ? h("ul", { class: "tags project-card__tags", "aria-label": "Key skills" }, tags.map(function (t) { return h("li", { class: "tag", text: t }); })) : null,
          h("div", { class: "project-card__foot" }, [
            h("button", { type: "button", class: "btn btn--teal project-card__btn", "data-open": p.id,
              "aria-describedby": p.id + "-title" }, ["View Project", icon("arrow")])
          ])
        ])
      ]));
    });
  }

  function renderJourney() {
    var S = C.journeySection;
    setText("journeyLabel", S.label);
    setText("journeyHeading", S.heading);
    setText("journeyLead", S.statement);
    var tl = $("#timeline");
    (C.experiences || []).filter(function (e) { return e.published; }).forEach(function (e) {
      // card thumbnail: `thumbnail` if given, otherwise the detail `photo`
      var thumb = e.thumbnail && has(e.thumbnail.src) ? { src: e.thumbnail.src, position: e.thumbnail.position }
        : e.photo && has(e.photo.src) ? { src: e.photo.src, position: e.photo.thumbPosition } : null;
      var card = h("button", { type: "button", class: "timeline__card" + (thumb ? " timeline__card--thumb" : ""), "data-open": e.id }, [
        h("span", { class: "visually-hidden", text: "Stage " + e.stage + ": " }),
        // decorative inside the button (the card's text already names it); the photos with alt text are in the detail window
        thumb ? h("span", { class: "timeline__thumb", "aria-hidden": "true" }, h("img", {
          src: assetURL(thumb.src), alt: "", loading: "lazy", decoding: "async", width: 112, height: 112,
          style: has(thumb.position) ? "object-position:" + thumb.position : null
        })) : null,
        h("span", { class: "timeline__org", text: e.shortName || e.organisation }),
        h("span", { class: "timeline__theme", text: e.theme }),
        h("span", { class: "timeline__statement", text: e.statement }),
        has(e.duration) ? h("span", { class: "timeline__date", text: e.duration }) : null,
        h("span", { class: "timeline__open" }, ["Details", icon("arrow")])
      ]);
      tl.appendChild(h("li", { class: "timeline__item reveal" }, [
        card,
        h("span", { class: "timeline__marker", "aria-hidden": "true", text: e.stage })
      ]));
    });
    var cv = S.combined;
    if (cv && has(cv.text)) {
      var wrap = $("#combinedValue");
      wrap.appendChild(h("div", { class: "reveal" }, [
        h("p", { class: "eyebrow", text: "Combined Professional Value" }),
        h("h3", { text: cv.heading })
      ]));
      wrap.appendChild(h("p", { class: "reveal", text: cv.text }));
    }
    // horizon transition into the dark Capability Compass section
    var band = h("div", { class: "transition-band", "aria-hidden": "true" });
    var svg = s("svg", { viewBox: "0 0 1440 120", preserveAspectRatio: "none", focusable: "false" }, [
      s("rect", { width: "1440", height: "120", fill: "#EEEEEE" }),
      s("path", { d: "M0 120 Q720 -30 1440 120 Z", fill: "#071B2B" }),
      s("path", { d: "M0 120 Q720 10 1440 120", fill: "none", stroke: "#B9E4E8", "stroke-opacity": ".25", "stroke-width": "1" }),
      s("path", { d: "M0 120 Q720 50 1440 120", fill: "none", stroke: "#B9E4E8", "stroke-opacity": ".15", "stroke-width": "1" })
    ]);
    band.appendChild(svg);
    band.style.background = "transparent";
    var journey = $("#journey");
    journey.parentNode.insertBefore(band, journey.nextSibling);
  }

  function renderSkills() {
    var S = C.skillsSection;
    setText("skillsLabel", S.label);
    setText("skillsHeading", S.heading);
    setText("skillsLead", S.statement);

    var tk = $("#toolkit");
    tk.appendChild(h("h3", { class: "surface__title", text: "Professional Toolkit" }));
    tk.appendChild(h("p", { class: "surface__lead", text: "Methods, tools and languages, grouped by discipline." }));
    // two-column grid of categories; an odd last category (Languages) spans the full width
    var groups = C.toolkit || [], tkGrid = h("div", { class: "toolkit__grid" });
    groups.forEach(function (g, i) {
      var full = groups.length % 2 === 1 && i === groups.length - 1;
      tkGrid.appendChild(h("div", { class: "toolkit__group" + (full ? " toolkit__group--full" : "") }, [
        h("h4", null, [h("span", { text: ("0" + (i + 1)).slice(-2) }), g.name]),
        h("ul", { class: "tags" }, g.items.map(function (t) { return h("li", { class: "tag", text: t }); }))
      ]));
    });
    tk.appendChild(tkGrid);

    buildApplied($("#applied"));

    var ed = $("#education");
    ed.appendChild(h("h3", { class: "surface__title", text: "Academic Foundation" }));
    var edGrid = h("div", { class: "edu-grid" }); // institutions side by side
    ed.appendChild(edGrid);
    (C.education || []).forEach(function (e) {
      // logo sits in a fixed-size frame (contain) so wide and tall logos carry equal weight;
      // alt "" in content.js marks it decorative (the institution name is printed beside it)
      var mark = e.logo && has(e.logo.src)
        ? h("span", { class: "edu-item__logo" }, h("img", { src: assetURL(e.logo.src), alt: typeof e.logo.alt === "string" ? e.logo.alt : e.institution + " logo", loading: "lazy", decoding: "async" }))
        : h("span", { class: "edu-item__mark", "aria-hidden": "true" }, compassMark(22));
      edGrid.appendChild(h("div", { class: "edu-item" + (e.logo && has(e.logo.src) ? " edu-item--logo" : "") }, [
        mark,
        h("div", null, [
          h("p", { class: "edu-item__inst", text: e.institution }),
          h("h4", { text: e.award }),
          has(e.detail) ? h("p", { text: e.detail }) : null,
          has(e.dates) ? h("p", { class: "edu-item__dates", text: e.dates }) : null,
          e.evidence && REG[e.evidence] ? evidenceControl(e.evidence) : null
        ])
      ]));
    });

    var confirmed = (C.researchResources || []).filter(function (r) { return r.confirmed; });
    if (confirmed.length) {
      var res = $("#resources");
      res.hidden = false;
      res.appendChild(h("h3", { class: "surface__title", text: "Research Resources" }));
      res.appendChild(h("p", { class: "surface__lead", text: "Institutional data sources used in my academic research." }));
      res.appendChild(h("ul", null, confirmed.map(function (r) {
        return h("li", null, [
          has(r.url) ? h("a", { class: "text-link", href: r.url, target: "_blank", rel: "noopener" }, [r.name, icon("open")]) : h("strong", { text: r.name }),
          has(r.usedFor) ? h("p", { class: "edu-item__dates", text: r.usedFor }) : null
        ]);
      })));
    }
  }

  function renderContact() {
    var K = C.contact;
    setText("contactLabel", K.label);
    setText("contactHeading", K.heading);
    setText("contactTagline", has(K.tagline) ? "\u201C" + K.tagline + "\u201D" : "");
    setText("contactInterest", K.interest);

    // right column: three compact rows (icon + term, value)
    var rows = $("#contactRows");
    function row(ic, term, value) {
      rows.appendChild(h("div", { class: "contact__row" }, [
        h("dt", null, [h("span", { class: "contact__row-icon" }, icon(ic)), term]),
        h("dd", null, value)
      ]));
    }
    if (has(K.email)) row("mail", "Email", h("a", { href: "mailto:" + K.email, text: K.email }));
    if (has(K.linkedin)) row("linkedin", "LinkedIn", h("a", { href: K.linkedin, target: "_blank", rel: "noopener noreferrer" },
      [K.linkedinLabel || K.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), icon("open"), h("span", { class: "visually-hidden", text: " (opens in a new tab)" })]));
    if (has(K.location)) row("pin", "Location", K.location);
    $(".contact__rows").hidden = !rows.children.length;

    // left column actions, in order: LinkedIn (outline) · Download CV (teal, leads to the CV page) · Email me (teal)
    var L = K.actionLabels || {};
    var actions = $("#contactActions");
    if (has(K.linkedin)) actions.appendChild(h("a", { class: "btn btn--outline-aqua contact__btn", href: K.linkedin, target: "_blank", rel: "noopener noreferrer" },
      [icon("linkedin"), h("span", { text: L.linkedin || "LinkedIn" }), icon("open"), h("span", { class: "visually-hidden", text: " (opens in a new tab)" })]));
    if (has(K.cvPage)) actions.appendChild(h("a", { class: "btn btn--teal contact__btn contact__btn--cv", href: K.cvPage },
      [h("span", { text: L.cv || "Download CV" }), icon("down"), h("span", { class: "visually-hidden", text: " (opens the CV page to view or download the PDF)" })]));
    else if (K.cv && has(K.cv.href)) actions.appendChild(h("a", { class: "btn btn--teal contact__btn contact__btn--cv", href: K.cv.href, download: K.cv.fileName || "" },
      [h("span", { text: L.cv || "Download CV" }), icon("down")]));
    if (has(K.email)) actions.appendChild(h("a", { class: "btn btn--teal contact__btn", href: "mailto:" + K.email },
      [icon("mail"), h("span", { text: L.email || "Email me" }), icon("open"), h("span", { class: "visually-hidden", text: " (opens your email app)" })]));
    actions.hidden = !actions.children.length;

    setText("footerText", C.footer.text);
    setText("ctaEyebrow", C.cta.eyebrow);
    setText("ctaTitle", C.cta.title);
    var ctaBtn = $("#ctaButton"); ctaBtn.textContent = C.cta.button; ctaBtn.appendChild(icon("arrow"));
  }

  /* =================================================================
     DECORATIVE GLOBES
     ================================================================= */
  function compassMark(size) {
    return s("svg", { viewBox: "0 0 24 24", width: size, height: size, "aria-hidden": "true", focusable: "false" }, [
      s("circle", { cx: 12, cy: 12, r: 10, fill: "none", stroke: "currentColor", "stroke-width": "1.2" }),
      s("path", { d: "M12 4l2.2 8H9.8z", fill: "currentColor" }),
      s("path", { d: "M12 20l-2.2-8h4.4z", fill: "none", stroke: "currentColor", "stroke-width": "1" })
    ]);
  }

  function miniGlobe() {
    var g = s("svg", { viewBox: "0 0 200 200", "aria-hidden": "true", focusable: "false" });
    var st = { fill: "none", stroke: "currentColor", "stroke-width": ".8" };
    g.appendChild(s("circle", Object.assign({ cx: 100, cy: 100, r: 90 }, st)));
    [-60, -30, 0, 30, 60].forEach(function (lat) {
      var r = lat * Math.PI / 180;
      g.appendChild(s("ellipse", Object.assign({ cx: 100, cy: 100 - 90 * Math.sin(r), rx: 90 * Math.cos(r), ry: 90 * Math.cos(r) * 0.12 }, st)));
    });
    [15, 45, 75].forEach(function (lon) {
      g.appendChild(s("ellipse", Object.assign({ cx: 100, cy: 100, rx: 90 * Math.sin(lon * Math.PI / 180), ry: 90 }, st)));
    });
    return g;
  }

  /* Hero wireframe globe — orthographic latitude/longitude lines, slowly
     rotating meridians and decorative (non-factual) connection paths. */
  function buildGlobe(host) {
    var R = 170, cx = 200, cy = 200, tilt = 0.32;
    var svg = s("svg", { viewBox: "0 0 400 400", focusable: "false" });
    var st = { fill: "none", stroke: "currentColor" };
    // soft glow (SVG filter, so it works in every browser that renders the globe) used on
    // the outline, equator, routes and city points only; a faint navy disc keeps the
    // wireframe legible over the Hero photograph
    svg.appendChild(s("defs", null, [
      s("filter", { id: "globeGlow", x: "-20%", y: "-20%", width: "140%", height: "140%" }, [
        s("feGaussianBlur", { in: "SourceGraphic", stdDeviation: "2.2", result: "blur" }),
        s("feMerge", null, [s("feMergeNode", { in: "blur" }), s("feMergeNode", { in: "SourceGraphic" })])
      ]),
      s("radialGradient", { id: "globeBack", cx: "50%", cy: "50%", r: "50%" }, [
        s("stop", { offset: "0%", "stop-color": "#071B2B", "stop-opacity": ".45" }),
        s("stop", { offset: "100%", "stop-color": "#071B2B", "stop-opacity": ".2" })
      ])
    ]));
    svg.appendChild(s("circle", { cx: cx, cy: cy, r: R, fill: "url(#globeBack)" }));
    svg.appendChild(s("circle", { cx: cx, cy: cy, r: R + 22, fill: "none", stroke: "currentColor", "stroke-opacity": ".26", "stroke-dasharray": "1 5" }));
    svg.appendChild(s("circle", Object.assign({ cx: cx, cy: cy, r: R, "stroke-opacity": ".72", "stroke-width": "1.3", filter: "url(#globeGlow)" }, st)));
    for (var lat = -60; lat <= 60; lat += 30) {
      var r = lat * Math.PI / 180;
      svg.appendChild(s("ellipse", Object.assign({ cx: cx, cy: cy - R * Math.sin(r) * Math.cos(tilt), rx: R * Math.cos(r), ry: R * Math.cos(r) * Math.sin(tilt), "stroke-opacity": lat === 0 ? ".7" : ".38", "stroke-width": ".9" }, lat === 0 ? { filter: "url(#globeGlow)" } : null, st)));
    }
    var meridians = [];
    for (var i = 0; i < 6; i++) {
      var m = s("ellipse", Object.assign({ cx: cx, cy: cy, ry: R, rx: 1, "stroke-opacity": ".42", "stroke-width": ".9" }, st));
      svg.appendChild(m); meridians.push(m);
    }
    var routes = s("g", { filter: "url(#globeGlow)" });
    svg.appendChild(routes);
    var pts = [[21, 105], [47, 19], [36, 138], [51, 10], [-25, 134], [1.3, 103.8]];
    var dotLayer = s("g", { filter: "url(#globeGlow)" });
    svg.appendChild(dotLayer);
    var dots = pts.map(function () {
      var d = s("circle", { r: 4.5, fill: "#B9E4E8", stroke: "#071B2B", "stroke-width": "2" });
      dotLayer.appendChild(d); return d;
    });
    var paths = [[0, 1], [0, 2], [1, 3], [0, 4], [0, 5]].map(function (pair) {
      var p = s("path", { fill: "none", stroke: "#B9E4E8", "stroke-width": "1.3", "stroke-opacity": ".9", class: "route" });
      routes.appendChild(p); return { el: p, a: pair[0], b: pair[1] };
    });
    host.appendChild(svg);

    function project(latDeg, lonDeg, rot) {
      var la = latDeg * Math.PI / 180, lo = (lonDeg + rot) * Math.PI / 180;
      var x = Math.cos(la) * Math.sin(lo);
      var y = Math.sin(la);
      var z = Math.cos(la) * Math.cos(lo);
      // apply tilt around the x-axis
      var y2 = y * Math.cos(tilt) - z * Math.sin(tilt);
      var z2 = y * Math.sin(tilt) + z * Math.cos(tilt);
      return { x: cx + R * x, y: cy - R * y2, z: z2 };
    }
    function frame(rot) {
      meridians.forEach(function (m, i) {
        var lon = (i * 30 + rot) % 180;
        m.setAttribute("rx", Math.abs(R * Math.sin(lon * Math.PI / 180)).toFixed(2));
      });
      var P = pts.map(function (p) { return project(p[0], p[1], rot); });
      dots.forEach(function (d, i) {
        d.setAttribute("cx", P[i].x.toFixed(1)); d.setAttribute("cy", P[i].y.toFixed(1));
        d.setAttribute("opacity", P[i].z > 0.05 ? 1 : 0);
      });
      paths.forEach(function (pp) {
        var A = P[pp.a], B = P[pp.b];
        if (A.z > 0.05 && B.z > 0.05) {
          var mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
          var dx = mx - cx, dy = my - cy, len = Math.sqrt(dx * dx + dy * dy) || 1;
          var lift = 40 + Math.sqrt((A.x - B.x) * (A.x - B.x) + (A.y - B.y) * (A.y - B.y)) * 0.2;
          var qx = mx + dx / len * lift, qy = my + dy / len * lift;
          pp.el.setAttribute("d", "M" + A.x.toFixed(1) + " " + A.y.toFixed(1) + "Q" + qx.toFixed(1) + " " + qy.toFixed(1) + " " + B.x.toFixed(1) + " " + B.y.toFixed(1));
          pp.el.setAttribute("opacity", Math.min(A.z, B.z) > 0.2 ? 1 : 0.4);
        } else pp.el.setAttribute("d", "");
      });
    }
    var rot = -80;
    frame(rot);
    if (reduceMotion) return;
    var running = true, last = 0;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { running = es[0].isIntersecting; if (running) requestAnimationFrame(tick); }).observe(host);
    }
    function tick(t) {
      if (!running) return;
      if (last) rot -= (t - last) * 0.006;
      last = t;
      frame(rot);
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(function (t) { last = t; tick(t); });
  }

  /* =================================================================
     GLOBAL FOOTPRINT MAP
     ================================================================= */
  function buildMap() {
    var F = C.footprint, M = window.PORTFOLIO_MAP;
    setText("footprintHeading", F.statement);
    setText("footprintIntro", F.intro);
    setText("mapModesLabel", F.exploreLabel);
    setText("mapNote", F.note + " " + F.attribution);
    var canvas = $("#mapCanvas");
    if (!M) { canvas.closest(".map-wrap").hidden = true; }

    function proj(lon, lat) {
      var l = lon * Math.PI / 180, p = lat * Math.PI / 180, p2 = p * p, p4 = p2 * p2;
      var x = l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4)));
      var y = p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)));
      return [M.translate[0] + M.scale * x, M.translate[1] - M.scale * y];
    }
    var ASPECT = 0.5;
    function boxFor(lon0, lat0, lon1, lat1) {
      var pts = [proj(lon0, lat0), proj(lon1, lat1), proj(lon0, lat1), proj(lon1, lat0), proj((lon0 + lon1) / 2, lat0), proj((lon0 + lon1) / 2, lat1)];
      var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
      var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
      var w = x1 - x0, hgt = y1 - y0;
      if (hgt / w > ASPECT) { var nw = hgt / ASPECT; x0 -= (nw - w) / 2; w = nw; } else { var nh = w * ASPECT; y0 -= (nh - hgt) / 2; hgt = nh; }
      return [x0, y0, w, hgt];
    }
    var world = (function () { var top = proj(0, 84)[1], bot = proj(0, -58)[1]; return [0, top, M.width, bot - top]; })();
    ASPECT = world[3] / world[2];
    var REGIONS = { world: world, europe: boxFor(-8, 38, 30, 63), asia: boxFor(68, -47, 178, 52) };

    // countries awaiting owner confirmation (`confirmed: false`) are not shown
    var COUNTRIES = F.countries.filter(function (c) { return c.confirmed !== false; });

    var svg = s("svg", { viewBox: world.join(" "), role: "img", "aria-label": "World map showing " + COUNTRIES.length + " countries connected to my academic research and international experience. Use the country buttons to explore each one.", focusable: "false" });
    svg.appendChild(s("path", { class: "map__sphere", d: M.sphere }));
    svg.appendChild(s("path", { class: "map__grat", d: M.graticule }));
    svg.appendChild(s("path", { class: "map__land", d: M.land }));
    var layer = s("g", { "aria-hidden": "true" });
    svg.appendChild(layer);
    canvas.appendChild(svg);

    var state = { mode: F.modes[0].id, country: null, region: "world", vb: world.slice() };
    var markers = {};
    COUNTRIES.forEach(function (c) {
      var p = proj(c.lon, c.lat);
      var g = s("g", { class: "marker", "data-id": c.id, transform: "translate(" + p[0].toFixed(1) + " " + p[1].toFixed(1) + ")" }, [
        s("circle", { class: "marker__hit", r: 9 }),
        s("circle", { class: "marker__ring", r: 9 }),
        s("circle", { class: "marker__dot", r: 4.5 }),
        s("text", { class: "marker__label", x: 8, y: -8, text: c.name })
      ]);
      g.appendChild(s("title", { text: c.name }));
      g.addEventListener("click", function () { select(c.id); });
      layer.appendChild(g);
      markers[c.id] = g;
    });

    // mode switcher (radio group)
    var modesEl = $("#mapModes");
    var MODE_ICONS = { research: "book", international: "globe" };
    F.modes.forEach(function (m) {
      modesEl.appendChild(h("button", { type: "button", role: "radio", "data-mode": m.id, "aria-checked": "false", tabindex: "-1" },
        [MODE_ICONS[m.id] ? icon(MODE_ICONS[m.id]) : null, h("span", { text: m.label })]));
    });
    modesEl.style.setProperty("--segments", F.modes.length);
    modesEl.addEventListener("click", function (e) { var b = e.target.closest("[data-mode]"); if (b) setMode(b.getAttribute("data-mode"), true); });
    modesEl.addEventListener("keydown", function (e) {
      var keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      if (!keys[e.key]) return;
      e.preventDefault();
      var i = F.modes.findIndex(function (m) { return m.id === state.mode; });
      var next = F.modes[(i + keys[e.key] + F.modes.length) % F.modes.length].id;
      setMode(next, true);
      $('[data-mode="' + next + '"]', modesEl).focus();
    });

    // region zoom
    $$(".map-zoom button").forEach(function (b) {
      b.addEventListener("click", function () { zoomTo(b.getAttribute("data-region")); });
    });

    function inMode(c) { return c.modes.indexOf(state.mode) !== -1; }
    function exposureFor(c) {
      return c.exposure.filter(function (e) { return state.mode === "research" ? e === "research" : e !== "research"; });
    }
    function styleFor(c) {
      var ex = exposureFor(c)[0];
      if (ex === "professional" || ex === "education") return "education";
      return ex || "research";
    }

    function setMode(id, userAction) {
      var changed = state.mode !== id;
      state.mode = id;
      $$("[data-mode]", modesEl).forEach(function (b) {
        var on = b.getAttribute("data-mode") === id;
        b.setAttribute("aria-checked", on ? "true" : "false");
        b.setAttribute("tabindex", on ? "0" : "-1");
      });
      // slide the active background to the selected segment
      modesEl.style.setProperty("--active", F.modes.findIndex(function (m) { return m.id === id; }));
      var mode = F.modes.filter(function (m) { return m.id === id; })[0];
      $("#mapModeDesc").textContent = mode.description;
      COUNTRIES.forEach(function (c) {
        var g = markers[c.id];
        g.style.display = inMode(c) ? "" : "none";
        g.setAttribute("class", "marker marker--" + styleFor(c));
      });
      renderLegend();
      renderList();
      var current = COUNTRIES.filter(function (c) { return c.id === state.country && inMode(c); })[0];
      select(current ? current.id : COUNTRIES.filter(inMode)[0].id, !userAction);
      // one short fade-in of the markers and country information (no movement)
      if (userAction && changed && !reduceMotion) {
        [layer, $("#countryPanel"), $("#mapModeDesc")].forEach(function (el) {
          if (el && el.animate) el.animate([{ opacity: 0.15 }, { opacity: 1 }], { duration: 260, easing: "ease-out" });
        });
      }
    }

    function renderLegend() {
      var L = $("#mapLegend"); L.innerHTML = "";
      var items = state.mode === "research"
        ? [["research", "Academic research"]]
        : [["education", "Professional experience / international education (physical presence)"], ["business", "Business interaction"], ["client", "Client exposure"]];
      items.forEach(function (it) {
        var dot = s("svg", { viewBox: "0 0 12 12", "aria-hidden": "true" }, s("circle", {
          cx: 6, cy: 6, r: 4.5,
          fill: it[0] === "client" ? "#FFFFFF" : it[0] === "education" ? "#071B2B" : "#167D8D",
          stroke: it[0] === "client" ? "#167D8D" : "#FFFFFF", "stroke-width": it[0] === "client" ? 2 : 1
        }));
        L.appendChild(h("li", null, [dot, it[1]]));
      });
    }

    function renderList() {
      var list = $("#countryList"); list.innerHTML = "";
      COUNTRIES.filter(inMode).forEach(function (c) {
        list.appendChild(h("button", { type: "button", "data-country": c.id, "aria-pressed": "false", "aria-controls": "countryPanel", text: c.name }));
      });
    }
    $("#countryList").addEventListener("click", function (e) {
      var b = e.target.closest("[data-country]"); if (b) select(b.getAttribute("data-country"));
    });

    function select(id, silent) {
      state.country = id;
      var c = COUNTRIES.filter(function (x) { return x.id === id; })[0];
      Object.keys(markers).forEach(function (k) {
        markers[k].classList.toggle("is-active", k === id);
      });
      // bring active marker to front
      if (markers[id]) layer.appendChild(markers[id]);
      $$("#countryList [data-country]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-country") === id ? "true" : "false"); });
      var panel = $("#countryPanel"); panel.innerHTML = "";
      var types = exposureFor(c).map(function (t) { return h("li", { text: F.exposureTypes[t] }); });
      var desc = c[state.mode], research = state.mode === "research";
      var ev = (c.evidence || []).filter(function (r) {
        // in each mode only show evidence relevant to that mode; in Academic Research mode only
        // links to featured projects count (plain course labels are not evidence)
        var id2 = r.id || "";
        if (research) return id2.indexOf("project-") === 0;
        return id2.indexOf("project-") !== 0;
      });
      var controls = ev.map(function (r) { return evidenceControl(r); }).filter(Boolean);
      // featured = linked to a published Selected Academic Project; otherwise additional coursework
      var featured = research && controls.length > 0;
      panel.appendChild(h("p", { class: "mini-label", text: research ? (featured ? "Featured Academic Research" : "Additional Academic Research") : "International experience" }));
      panel.appendChild(h("h4", { text: c.name }));
      if (!research) panel.appendChild(h("ul", { class: "exposure", "aria-label": "Type of exposure" }, types));
      if (has(desc)) panel.appendChild(h("p", { text: desc }));
      if (research && !featured && has(c.researchCourse)) panel.appendChild(h("p", null, ["Course: ", h("strong", { text: c.researchCourse })]));
      if (!research) {
        panel.appendChild(h("p", { class: "presence", text: c.presence ? "Includes physical presence." : "Through international business communication or client work — not physical presence." }));
      }
      if (controls.length) {
        panel.appendChild(h("p", { class: "mini-label", text: research ? (controls.length > 1 ? "Related Projects" : "Related Project") : "Related evidence" }));
        panel.appendChild(h("ul", { class: "evidence-list" }, controls.map(function (x) { return h("li", null, x); })));
      }
      if (!silent && state.region !== "world") {
        // keep the region in view; switch to world if the country falls outside
        var p = proj(c.lon, c.lat), vb = REGIONS[state.region];
        if (p[0] < vb[0] || p[0] > vb[0] + vb[2] || p[1] < vb[1] || p[1] > vb[1] + vb[3]) zoomTo("world");
      }
    }

    function applyVB(vb) {
      state.vb = vb;
      svg.setAttribute("viewBox", vb.map(function (n) { return n.toFixed(2); }).join(" "));
      var k = vb[2] / world[2];
      Object.keys(markers).forEach(function (id) {
        var g = markers[id];
        var hit = g.children[0], ring = g.children[1], dot = g.children[2], label = g.children[3];
        hit.setAttribute("r", (11 * k).toFixed(2));
        ring.setAttribute("r", (11 * k).toFixed(2));
        dot.setAttribute("r", (6 * k).toFixed(2));
        label.setAttribute("font-size", (15 * k).toFixed(2));
        label.setAttribute("x", (12 * k).toFixed(2));
        label.setAttribute("y", (-11 * k).toFixed(2));
        label.style.strokeWidth = (4 * k) + "px";
      });
    }
    function zoomTo(region) {
      state.region = region;
      $$(".map-zoom button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-region") === region ? "true" : "false"); });
      var from = state.vb.slice(), to = REGIONS[region];
      if (reduceMotion) { applyVB(to); return; }
      var t0 = null;
      function step(t) {
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / 600), e = 1 - Math.pow(1 - p, 3);
        applyVB(from.map(function (v, i) { return v + (to[i] - v) * e; }));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    applyVB(world);
    setMode(state.mode, false);
  }

  /* =================================================================
     CAPABILITY COMPASS
     ================================================================= */
  var capState = { index: 0 };
  function buildCompass() {
    var S = C.capabilitiesSection, caps = C.capabilities;
    setText("capLabel", S.label);
    setText("capHeading", S.heading);
    setText("capLead", S.statement);
    var host = $("#compass"), cx = 300, cy = 300, r0 = 112, r1 = 232, n = caps.length, step = 360 / n;
    function pt(r, deg) { var a = (deg - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
    function sector(ra, rb, a0, a1) {
      var p0 = pt(rb, a0), p1 = pt(rb, a1), p2 = pt(ra, a1), p3 = pt(ra, a0), large = a1 - a0 > 180 ? 1 : 0;
      return "M" + p0.join(" ") + "A" + rb + " " + rb + " 0 " + large + " 1 " + p1.join(" ") + "L" + p2.join(" ") + "A" + ra + " " + ra + " 0 " + large + " 0 " + p3.join(" ") + "Z";
    }
    var svg = s("svg", { viewBox: "-20 -20 640 640", focusable: "false" });
    svg.appendChild(s("circle", { class: "compass__ring", cx: cx, cy: cy, r: 262 }));
    for (var t = 0; t < 72; t++) {
      var a = pt(255, t * 5), b = pt(t % 18 === 0 ? 240 : 249, t * 5);
      if (t % 3 === 0) svg.appendChild(s("line", { class: "compass__tick", x1: a[0], y1: a[1], x2: b[0], y2: b[1] }));
    }
    [["N", 0], ["E", 90], ["S", 180], ["W", 270]].forEach(function (d) {
      var p = pt(286, d[1]);
      svg.appendChild(s("text", { class: "compass__cardinal", x: p[0], y: p[1], "aria-hidden": "true", text: d[0] }));
    });
    var tablist = s("g", { role: "tablist", "aria-label": "Capabilities", "aria-orientation": "horizontal" });
    svg.appendChild(tablist);
    var tabs = caps.map(function (cap, i) {
      var a0 = i * step - step / 2, a1 = i * step + step / 2;
      var mid = i * step;
      var words = splitLabel(cap.name);
      var lp = pt((r0 + r1) / 2 + 4, mid);
      var label = s("text", { class: "seg__label", x: lp[0], y: lp[1] - (words.length - 1) * 9 });
      words.forEach(function (w, wi) { label.appendChild(s("tspan", { x: lp[0], dy: wi === 0 ? 0 : 18, text: w + (wi < words.length - 1 ? " " : "") })); });
      var tip = pt(r1 + 14, mid), tl = pt(r1 + 4, mid - 3), tr = pt(r1 + 4, mid + 3);
      var g = s("g", { class: "seg", role: "tab", id: "cap-tab-" + cap.id, tabindex: i === 0 ? "0" : "-1",
        "aria-selected": i === 0 ? "true" : "false", "aria-controls": "capPanel", "aria-label": cap.name, "data-index": i }, [
        s("path", { class: "seg__shape", d: sector(r0, r1, a0, a1) }),
        s("path", { class: "seg__outline", d: sector(r0 + 6, r1 - 6, a0 + 1.6, a1 - 1.6) }),
        s("path", { class: "seg__pointer", d: "M" + tip.join(" ") + "L" + tl.join(" ") + "L" + tr.join(" ") + "Z" }),
        label
      ]);
      g.addEventListener("click", function () { selectCap(i, true); });
      tablist.appendChild(g);
      return g;
    });
    // centre
    var centre = s("g", { "aria-hidden": "true" }, [
      s("circle", { class: "compass__centre-bg", cx: cx, cy: cy, r: r0 - 8 }),
      s("path", { class: "compass__needle", id: "compassNeedle", d: "M300 196 L308 214 L300 210 L292 214 Z" }),
      s("text", { class: "compass__centre-title", x: cx, y: 250 }, [
        s("tspan", { x: cx, dy: 0, text: "MY PROFESSIONAL" }), s("tspan", { x: cx, dy: 16, text: "COMPASS" })
      ]),
      s("line", { x1: 262, x2: 338, y1: 285, y2: 285, stroke: "#B9E4E8", "stroke-opacity": ".4" }),
      s("text", { class: "compass__centre-sub", x: cx, y: 312 }, [
        s("tspan", { x: cx, dy: 0, text: "A Global Perspective." }), s("tspan", { x: cx, dy: 20, text: "An Analytical Mindset." })
      ])
    ]);
    svg.appendChild(centre);
    host.appendChild(svg);

    // accessible alternative controls (mobile)
    var alt = h("div", { class: "compass-tabs", role: "group", "aria-label": "Choose a capability" },
      caps.map(function (cap, i) { return h("button", { type: "button", "aria-pressed": i === 0 ? "true" : "false", "aria-controls": "capPanel", "data-cap": i, text: cap.name }); }));
    alt.addEventListener("click", function (e) { var b = e.target.closest("[data-cap]"); if (b) selectCap(+b.getAttribute("data-cap"), false); });
    $(".compass-wrap").appendChild(alt);

    tablist.addEventListener("keydown", function (e) {
      var i = capState.index, next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % n;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + n) % n;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = n - 1;
      else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectCap(i, true); return; }
      if (next === null) return;
      e.preventDefault();
      selectCap(next, true);
      tabs[next].focus();
    });

    function selectCap(i, fromCompass) {
      capState.index = i;
      tabs.forEach(function (tEl, k) {
        tEl.setAttribute("aria-selected", k === i ? "true" : "false");
        tEl.setAttribute("tabindex", k === i ? "0" : "-1");
      });
      $$("[data-cap]", alt).forEach(function (b, k) { b.setAttribute("aria-pressed", k === i ? "true" : "false"); });
      renderCapPanel(i);
    }
    buildCompass.select = selectCap;
    selectCap(0, false);
  }
  function splitLabel(name) {
    var map = { "Ethical Global Citizens": ["Ethical Global", "Citizens"], "Digitally Adept": ["Digitally", "Adept"], "Critically Engaged": ["Critically", "Engaged"] };
    return map[name] || [name];
  }
  function renderCapPanel(i) {
    var cap = C.capabilities[i], panel = $("#capPanel");
    panel.setAttribute("aria-labelledby", "cap-tab-" + cap.id);
    panel.innerHTML = "";
    panel.classList.remove("is-swapping"); void panel.offsetWidth; panel.classList.add("is-swapping");
    function block(title, text) { return has(text) ? h("div", { class: "cap-panel__block" }, [h("h4", { text: title }), h("p", { text: text })]) : null; }
    var ev = (cap.evidence || []).filter(function (id) { return REG[id]; });
    append(panel, [
      h("p", { class: "cap-panel__index", text: ("0" + (i + 1)).slice(-2) + " / " + C.capabilities.length + " · Capability" }),
      h("h3", { class: "cap-panel__name", text: cap.name }),
      h("p", { class: "mini-label", text: "Professional principle" }),
      h("p", { class: "cap-panel__principle", text: cap.principle }),
      block("In Practice", cap.practice),
      block("How I Have Evolved", cap.evolved),
      block("My Next Direction", cap.next),
      ev.length ? h("div", { class: "cap-panel__block" }, [
        h("h4", { text: "Related Experiences & Projects" }),
        h("ul", { class: "cap-panel__evidence" }, ev.map(function (id) {
          return h("li", null, h("button", { type: "button", "data-open": id }, [REG[id].label, icon("arrow")]));
        }))
      ]) : null
    ]);
  }

  /* =================================================================
     APPLIED SKILLSET
     ================================================================= */
  function buildApplied(host) {
    var list = C.appliedSkills || [];
    if (!list.length) { host.hidden = true; return; }
    host.appendChild(h("h3", { class: "surface__title", text: "Applied Skillset" }));
    host.appendChild(h("p", { class: "surface__lead", text: "Select a skill to explore its application." }));
    // master-detail: skill buttons (left) and one panel per skill (right). All panels share one
    // grid cell, so the area is as tall as the longest skill and does not jump when switching;
    // inactive panels are hidden (visibility) and inert.
    // optional groups (appliedSkillGroups): one labelled tablist per group; arrow keys
    // move through all skills in order, across groups
    var groups = (C.appliedSkillGroups || []).filter(function (g) { return list.some(function (sk) { return sk.group === g.id; }); });
    if (groups.length) {
      var ordered = [];
      groups.forEach(function (g) { list.forEach(function (sk) { if (sk.group === g.id) ordered.push(sk); }); });
      list.forEach(function (sk) { if (ordered.indexOf(sk) === -1) ordered.push(sk); });
      list = ordered;
    }
    var tl = h("div", { class: "skill-groups" });
    var stack = h("div", { class: "applied__stack" });
    var lists = {};
    function listFor(gid) {
      if (lists[gid]) return lists[gid];
      var g = groups.filter(function (x) { return x.id === gid; })[0];
      var lab = g ? h("p", { class: "skill-groups__label", id: "applied-group-" + g.id, text: g.label }) : null;
      var pills = h("div", { class: "skill-pills", role: "tablist", "aria-orientation": "vertical" });
      if (lab) pills.setAttribute("aria-labelledby", lab.id); else pills.setAttribute("aria-label", "Applied skills");
      append(tl, [lab, pills]);
      return (lists[gid] = pills);
    }
    var btns = list.map(function (sk, i) {
      var b = h("button", { type: "button", role: "tab", id: "applied-tab-" + sk.id, "aria-controls": "appliedPanel-" + sk.id, "aria-selected": "false", tabindex: "-1" },
        [h("span", { text: sk.name }), icon("arrow")]);
      b.addEventListener("click", function () { select(i); });
      listFor(groups.length ? (sk.group || "_other") : "_all").appendChild(b);
      return b;
    });
    var panels = list.map(function (sk) {
      var ev = (sk.evidence || []).map(function (id) { return evidenceControl(id); }).filter(Boolean);
      var p = h("div", { class: "applied__panel", id: "appliedPanel-" + sk.id, role: "tabpanel", "aria-labelledby": "applied-tab-" + sk.id, tabindex: "0" });
      append(p, [
        h("p", { class: "mini-label", text: "Skill application" }),
        h("h4", { text: sk.name }),
        h("p", { class: "applied__app", text: sk.application }),
        h("p", { class: "mini-label", style: "margin-top:1rem", text: "Demonstrated through" }),
        h("h5", { text: sk.exampleTitle }),
        h("p", { text: sk.example }),
        ev.length ? h("ul", { class: "evidence-list" }, ev.map(function (x) { return h("li", null, x); })) : null
      ]);
      stack.appendChild(p);
      return p;
    });
    tl.addEventListener("keydown", function (e) {
      var i = btns.indexOf(document.activeElement), n = btns.length, next = null;
      if (i < 0) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % n;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + n) % n;
      else if (e.key === "Home") next = 0; else if (e.key === "End") next = n - 1;
      if (next === null) return;
      e.preventDefault(); select(next); btns[next].focus();
    });
    function select(i) {
      btns.forEach(function (b, k) { b.setAttribute("aria-selected", k === i ? "true" : "false"); b.setAttribute("tabindex", k === i ? "0" : "-1"); });
      panels.forEach(function (p, k) {
        var on = k === i;
        p.classList.toggle("is-active", on);
        if (on) { p.removeAttribute("inert"); p.removeAttribute("aria-hidden"); }
        else { p.setAttribute("inert", ""); p.setAttribute("aria-hidden", "true"); }
      });
    }
    host.appendChild(h("div", { class: "applied__body" }, [tl, stack]));
    select(0);
  }

  /* =================================================================
     GALLERIES & LIGHTBOX
     ================================================================= */
  /* Relative asset paths may contain spaces (e.g. "journey/Sife Sat/"): encode them
     so the same path works from file:// and GitHub Pages. */
  function assetURL(p) { return String(p).replace(/ /g, "%20"); }

  /* opts.pair: two photos side by side at equal size (4:3), one column on phones
     opts.wide: full-width 16:9 frame (e.g. one photo under a contribution)
     opts.portrait (with pair): narrower, centred pair of 3:4 frames */
  function gallery(images, opts) {
    images = (images || []).filter(function (im) { return im && has(im.src); });
    if (!images.length) return null;
    var pair = opts && opts.pair && images.length === 2;
    var g = h("div", { class: "gallery" + (images.length === 1 ? " gallery--single" : "") + (pair ? " gallery--pair" : "") + (opts && opts.wide ? " gallery--wide" : "") + (pair && opts.portrait ? " gallery--portrait" : "") });
    images.forEach(function (im) {
      var capText = [im.caption, im.relevance].filter(has).join(" ");
      var credit = [im.credit, im.date].filter(has).join(", ");
      var fig = h("figure", { class: im.type === "figure" ? "is-figure" : "" }, [
        h("button", { type: "button", "data-lightbox": "", "aria-label": "Enlarge image: " + (im.alt || im.caption || "") }, [
          h("img", { src: assetURL(im.src), alt: im.alt || "", loading: "lazy", decoding: "async",
            style: has(im.position) ? "object-position:" + im.position : null })
        ]),
        (capText || credit) ? h("figcaption", null, [capText, credit ? " (" + credit + ")" : ""]) : null
      ]);
      fig.querySelector("button")._image = im;
      g.appendChild(fig);
    });
    return g;
  }
  /* Single evidence photograph at its natural aspect ratio (never cropped),
     click to enlarge in the shared lightbox. Reusable for any experience. */
  function evidencePhoto(im) {
    if (!im || !has(im.src)) return null;
    var credit = [im.credit, im.date].filter(has).join(", ");
    var btn = h("button", { type: "button", class: "evidence-photo__open", "data-lightbox": "", "aria-label": "Enlarge photograph: " + (im.alt || im.caption || "") }, [
      h("img", { src: assetURL(im.src), alt: im.alt || "", loading: "lazy", decoding: "async", width: im.width || null, height: im.height || null }),
      h("span", { class: "evidence-photo__zoom", "aria-hidden": "true" }, icon("open"))
    ]);
    btn._image = im;
    return h("figure", { class: "evidence-photo" }, [
      btn,
      (has(im.caption) || credit) ? h("figcaption", null, [im.caption || "", credit ? " (" + credit + ")" : ""]) : null
    ]);
  }
  var lightbox = $("#lightbox"), lbOpener = null, lbScroll = null;
  function openLightbox(btn) {
    var im = btn._image; if (!im) return;
    lbOpener = btn;
    // remember the position inside the open detail window (if any) so closing returns exactly there
    lbScroll = dialog.open ? { el: $("#detailScroll"), top: $("#detailScroll").scrollTop } : null;
    $("#lightboxImg").src = assetURL(im.src);
    $("#lightboxImg").alt = im.alt || "";
    var cap = [im.caption, im.relevance].filter(has).join(" ");
    var credit = [im.credit, im.date].filter(has).join(", ");
    $("#lightboxCaption").textContent = cap + (credit ? " (" + credit + ")" : "");
    showModal(lightbox);
    focusNoScroll($("#lightboxClose"));
    syncUI();
  }
  function closeLightbox() {
    if (!lightbox.open) return;
    lightbox.close();
  }
  lightbox.addEventListener("close", function () {
    var s = lbScroll;
    if (lbOpener && document.contains(lbOpener)) focusNoScroll(lbOpener);
    if (s) s.el.scrollTop = s.top; // the dialog's own focus return may have nudged the window
    lbOpener = null; lbScroll = null;
    syncUI();
  });
  $("#lightboxClose").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });

  /* =================================================================
     DETAIL WINDOWS + HASH ROUTING
     ================================================================= */
  var dialog = $("#detailDialog");
  // afterClose: optional navigation to run once the window has fully closed;
  // when set it replaces the usual scroll/focus restore (see finishClose)
  var detail = { id: null, via: null, opener: null, scrollY: 0, afterClose: null, closing: false, closeTimer: 0, closedAt: 0 };

  // focus without letting the browser scroll anything into view
  function focusNoScroll(el) {
    if (!el) return;
    try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
  }
  // jump straight to a page position, bypassing the CSS smooth scrolling
  // (smooth scrolling stays on for normal navigation)
  function jumpTo(y) {
    try { window.scrollTo({ top: y, left: 0, behavior: "instant" }); } catch (e) { window.scrollTo(0, y); }
  }
  // While a window is open the site restores the page position itself. Turning the browser's
  // own history scroll restoration off for that time stops it from racing ours when
  // history.back() traverses to the entry the window was opened from.
  var nativeRestore = "scrollRestoration" in history ? history.scrollRestoration : null;
  function manualRestore(on) {
    if (nativeRestore === null) return;
    try { history.scrollRestoration = on ? "manual" : nativeRestore; } catch (e) { }
  }
  // After a window closes, the browser may still scroll on its own: history traversal to an
  // entry with a section hash (e.g. #home) scrolls to that section, and Chrome keeps a page
  // that was loaded with a hash pinned to it until the visitor scrolls. Hold the restored
  // position briefly and undo any scroll the visitor did not make. Smooth scrolling is paused
  // on <html> only for this moment so such a scroll cannot animate past the guard.
  var holdState = null;
  function holdScroll(y, ms) {
    releaseHold();
    var root = document.documentElement, prev = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    var st = { y: y, prev: prev };
    st.onScroll = function () { if (Math.abs(window.scrollY - st.y) > 1) jumpTo(st.y); };
    st.onUser = function () { releaseHold(); }; // the visitor scrolls or navigates: let go at once
    window.addEventListener("scroll", st.onScroll, { passive: true });
    ["wheel", "touchstart", "keydown", "pointerdown"].forEach(function (ev) { window.addEventListener(ev, st.onUser, { passive: true, capture: true }); });
    st.timer = setTimeout(releaseHold, ms);
    holdState = st;
  }
  function releaseHold() {
    var st = holdState; if (!st) return;
    holdState = null;
    clearTimeout(st.timer);
    window.removeEventListener("scroll", st.onScroll);
    ["wheel", "touchstart", "keydown", "pointerdown"].forEach(function (ev) { window.removeEventListener(ev, st.onUser, { capture: true }); });
    document.documentElement.style.scrollBehavior = st.prev;
  }

  // scroll an element inside the detail window only (scrollIntoView would also scroll the page)
  function scrollWithinDetail(el, smooth) {
    var sc = $("#detailScroll"); if (!sc || !el) return;
    var top = sc.scrollTop + el.getBoundingClientRect().top - sc.getBoundingClientRect().top - 12;
    try { sc.scrollTo({ top: Math.max(0, top), behavior: smooth && !reduceMotion ? "smooth" : "auto" }); } catch (e) { sc.scrollTop = Math.max(0, top); }
  }

  function showModal(d) {
    if (typeof d.showModal === "function") d.showModal();
    else d.setAttribute("open", "");
  }

  function renderProjectDetail(p) {
    var body = [];
    $("#detailKicker").textContent = "Project " + p.number + " · " + (C.projectsSection.heading || "Projects");
    var context = [has(p.course) ? "Course: " + p.course : "", p.institution].filter(has).join(" · ");
    body.push(h("header", { class: "detail__head" }, [
      h("p", { class: "detail__stage", text: p.number + " — " + p.category }),
      h("h2", { class: "detail__title", id: "detailTitle", text: p.title }),
      context ? h("p", { class: "detail__subtitle", text: context }) : null,
      [p.year, p.projectType].filter(has).length ? h("p", { class: "detail__meta", text: [p.year, p.projectType].filter(has).join(" · ") }) : null
    ]));
    function sec(title, content) { return content ? h("section", { class: "detail__section" }, [h("h3", { text: title }), content]) : null; }
    function tagList(arr) { return h("ul", { class: "tags" }, arr.map(function (t) { return h("li", { class: "tag", text: t }); })); }
    body.push(sec("Project Objective", has(p.objective) ? h("p", { text: p.objective }) : null));
    if (has(p.tools) || has(p.skills)) body.push(h("div", { class: "tag-columns detail__tags" }, [
      sec("Tools & Methods", has(p.tools) ? tagList(p.tools) : null),
      sec("Skills", has(p.skills) ? tagList(p.skills) : null)
    ]));
    if (has(p.outcome)) body.push(h("section", { class: "detail__section" }, [
      h("h3", { text: "Project Outcome" }),
      h("div", { class: "detail__impact" }, h("p", { text: p.outcome })),
      has(p.outcomeNote) ? h("p", { class: "detail__note", text: p.outcomeNote }) : null
    ]));
    body.push(sec(p.contributionsHeading || "Key Contributions", has(p.contributions)
      ? h("ul", { class: "contrib" }, p.contributions.map(function (c) { return h("li", { text: c }); })) : null));
    body.push(sec("Project Evidence", evidenceGrid(p.evidence, p.evidenceLayout)));
    var docs = (p.documents || []).filter(function (d) { return d && has(d.href); });
    if (docs.length) {
      var pres = docs.every(function (d) { return d.kind === "presentation"; });
      body.push(sec("Full Academic " + (pres ? "Presentation" : "Report") + (docs.length > 1 ? "s" : ""), docCards(docs, p.id)));
    }
    body.push(sec("Professional Takeaway", has(p.takeaway) ? h("p", { class: "takeaway", text: p.takeaway }) : null));
    body.push(relatedCaps(p.id));
    return body;
  }

  /* Project evidence images, always shown whole (no cropping), click to enlarge.
     layout: "pair" (two side by side), "lead" (first full width, then pairs),
     "stack" (one per row, for wide tables), "single". */
  function evidenceGrid(items, layout) {
    items = (items || []).filter(function (im) { return im && has(im.src); });
    if (!items.length) return null;
    if (items.length === 1) layout = "single";
    else if (!layout || (layout === "pair" && items.length !== 2)) layout = items.length === 2 ? "pair" : "lead";
    var g = h("div", { class: "evidence-grid evidence-grid--" + layout });
    items.forEach(function (im) {
      var btn = h("button", { type: "button", class: "evidence-grid__open", "data-lightbox": "", "aria-label": "Enlarge image: " + (im.alt || im.caption || "") }, [
        h("img", { src: assetURL(im.src), alt: im.alt || "", loading: "lazy", decoding: "async" }),
        h("span", { class: "evidence-photo__zoom", "aria-hidden": "true" }, icon("open"))
      ]);
      btn._image = im;
      g.appendChild(h("figure", { class: "evidence-grid__item" }, [btn, has(im.caption) ? h("figcaption", { text: im.caption }) : null]));
    });
    return g;
  }

  /* Full academic documents: one attachment card each; the embedded PDF viewer is
     created only when the visitor asks for it (nothing is preloaded). Browsers that
     cannot show PDFs inline (most phones) get Open in new tab / Download instead. */
  var expandedViewer = null; // window-filling viewer (fallback when full screen is unavailable)
  // phones and tablets (incl. iPadOS, which reports a Mac) open PDFs in a new tab:
  // mobile browsers either cannot embed PDFs or show only the first page in a frame
  var MOBILE = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "") ||
    (/Macintosh/.test(navigator.userAgent || "") && navigator.maxTouchPoints > 1);
  var PDF_INLINE = !MOBILE && (typeof navigator.pdfViewerEnabled === "boolean" ? navigator.pdfViewerEnabled : true);
  function docCards(docs, pid) {
    return h("ul", { class: "doc-list" }, docs.map(function (d, i) {
      var pres = d.kind === "presentation";
      var kind = (d.group ? "Group " : "") + "Academic " + (pres ? "Presentation" : "Report");
      var noun = pres ? "Presentation" : "Report";
      var meta = [d.format || "PDF", d.pages ? d.pages + " pages" : "", d.size].filter(has).join(" · ");
      var vid = pid + "-doc-" + (i + 1);
      var info = h("div", { class: "doc-card__info" }, [
        h("p", { class: "doc-card__kind", text: kind }),
        h("p", { class: "doc-card__title", text: d.title }),
        h("p", { class: "doc-card__meta", text: meta }),
        has(d.note) ? h("p", { class: "doc-card__note", text: d.note }) : null
      ]);
      var docIcon = h("span", { class: "doc-card__icon", "aria-hidden": "true" }, [icon("doc"), h("span", { text: d.format || "PDF" })]);
      if (!PDF_INLINE) {
        // phones/tablets and browsers without a PDF viewer: open the file directly
        var url0 = assetURL(d.href);
        return h("li", { class: "doc-card" }, h("div", { class: "doc-card__row" }, [docIcon, info,
          h("div", { class: "doc-card__actions" }, [
            h("a", { class: "btn btn--teal doc-card__view", href: url0, target: "_blank", rel: "noopener",
              "aria-label": "View full " + noun.toLowerCase() + ": " + d.title + " (PDF, opens in a new tab)" }, ["View Full " + noun, icon("open")]),
            h("a", { class: "text-link doc-card__dl", href: url0, download: d.href.split("/").pop() }, [icon("download"), "Download PDF"])
          ])
        ]));
      }
      var label = h("span", { text: "View Full " + noun });
      var btn = h("button", { type: "button", class: "btn btn--teal doc-card__view", "aria-expanded": "false", "aria-controls": vid }, [label, icon("down")]);
      var viewer = h("div", { class: "doc-viewer", id: vid, role: "region", "aria-label": d.title + " — document viewer" });
      viewer.hidden = true;
      btn.addEventListener("click", function () {
        if (btn.getAttribute("aria-expanded") === "true") closeViewer(); else openViewer();
      });
      function setExpanded(on) {
        viewer.classList.toggle("is-expanded", on);
        expandedViewer = on ? { viewer: viewer, off: function () { setExpanded(false); } } : null;
        var b = viewer.querySelector(".doc-viewer__fs");
        if (b) { b.setAttribute("aria-pressed", on ? "true" : "false"); b.querySelector("span").textContent = on ? "Exit full screen" : "Full screen"; if (on) b.focus(); }
      }
      var savedTop = null; // position inside the detail window before the viewer opened
      function closeViewer(keepFocus) {
        if (document.fullscreenElement === viewer && document.exitFullscreen) document.exitFullscreen();
        if (viewer.classList.contains("is-expanded")) setExpanded(false);
        viewer.innerHTML = ""; viewer.hidden = true; // removing the frame unloads the PDF
        btn.setAttribute("aria-expanded", "false"); label.textContent = "View Full " + noun;
        if (!keepFocus) {
          focusNoScroll(btn);
          var sc = $("#detailScroll");
          if (savedTop !== null && sc) sc.scrollTop = savedTop; // back to where the reader was
        }
        savedTop = null;
      }
      function openViewer() {
        var url = assetURL(d.href), file = d.href.split("/").pop();
        var tools = [];
        {
          // real full screen where the browser allows it; otherwise the viewer fills the window
          var fs = h("button", { type: "button", class: "doc-viewer__tool doc-viewer__fs", "aria-pressed": "false" }, [icon("expand"), h("span", { text: "Full screen" })]);
          fs.addEventListener("click", function () {
            if (document.fullscreenElement === viewer) { document.exitFullscreen(); return; }
            if (viewer.classList.contains("is-expanded")) { setExpanded(false); return; }
            if (document.fullscreenEnabled && viewer.requestFullscreen) {
              var p = viewer.requestFullscreen(); if (p && p.catch) p.catch(function () { });
              // some embedded browsers accept the request but never enter full screen
              setTimeout(function () { if (document.fullscreenElement !== viewer && viewer.isConnected && !viewer.hidden) setExpanded(true); }, 450);
            } else setExpanded(true);
          });
          tools.push(fs);
        }
        tools.push(h("a", { class: "doc-viewer__tool", href: url, target: "_blank", rel: "noopener", "aria-label": "Open " + d.title + " in a new tab" }, [icon("open"), h("span", { text: "Open in new tab" })]));
        tools.push(h("a", { class: "doc-viewer__tool", href: url, download: file, "aria-label": "Download " + d.title + " (PDF)" }, [icon("download"), h("span", { text: "Download PDF" })]));
        var collapse = h("button", { type: "button", class: "doc-viewer__tool" }, [icon("up"), h("span", { text: "Collapse" })]);
        collapse.addEventListener("click", function () { closeViewer(); });
        tools.push(collapse);
        viewer.innerHTML = "";
        append(viewer, [
          h("div", { class: "doc-viewer__bar" }, [h("p", { class: "doc-viewer__title", text: d.title }), h("div", { class: "doc-viewer__tools" }, tools)]),
          h("iframe", { class: "doc-viewer__frame", src: url + "#navpanes=0&view=FitH", title: d.title + " (PDF)" }),
          h("p", { class: "doc-viewer__hint", text: "Use the viewer's own controls to scroll and zoom. If the document does not appear, choose Open in new tab." })
        ]);
        var sc = $("#detailScroll");
        savedTop = sc ? sc.scrollTop : null;
        viewer.hidden = false;
        btn.setAttribute("aria-expanded", "true"); label.textContent = "Hide Full " + noun;
        // bring the viewer into view inside the window only; the page underneath never moves
        scrollWithinDetail(viewer, true);
      }
      var fsSaved = null;
      viewer.addEventListener("fullscreenchange", function () {
        var b = viewer.querySelector(".doc-viewer__fs"), on = document.fullscreenElement === viewer;
        var sc = $("#detailScroll");
        if (on) fsSaved = { top: sc ? sc.scrollTop : 0 };
        else if (fsSaved) { if (sc) sc.scrollTop = fsSaved.top; fsSaved = null; }
        if (b) { b.setAttribute("aria-pressed", on ? "true" : "false"); b.querySelector("span").textContent = on ? "Exit full screen" : "Full screen"; }
      });
      return h("li", { class: "doc-card" }, [h("div", { class: "doc-card__row" }, [docIcon, info, btn]), viewer]);
    }));
  }

  function relatedCaps(id) {
    var caps = C.capabilities.map(function (c, i) { return { c: c, i: i }; }).filter(function (x) { return (x.c.evidence || []).indexOf(id) !== -1; });
    if (!caps.length) return null;
    return h("section", { class: "detail__section" }, [
      h("h3", { text: "Capabilities demonstrated" }),
      h("p", { class: "related__hint", text: "Select a capability to explore its connections across my portfolio." }),
      h("ul", { class: "related" }, caps.map(function (x) {
        return h("li", null, h("button", { type: "button", class: "cap-link", "data-cap-link": x.i }, [h("span", { text: x.c.name }), icon("arrow")]));
      }))
    ]);
  }

  function renderExperienceDetail(e) {
    var body = [];
    $("#detailKicker").textContent = "Stage " + e.stage + " · Experience Journey";
    body.push(h("header", { class: "detail__head" }, [
      h("p", { class: "detail__stage", text: e.stage + " — " + e.theme }),
      h("h2", { class: "detail__title", id: "detailTitle", text: e.organisation }),
      has(e.position) ? h("p", { class: "detail__subtitle", text: e.position }) : null,
      [e.duration, e.context].filter(has).length ? h("p", { class: "detail__meta", text: [e.duration, e.context].filter(has).join(" · ") }) : null
    ]));
    function tagList(arr) { return h("ul", { class: "tags" }, arr.map(function (t) { return h("li", { class: "tag", text: t }); })); }
    if (has(e.tools) || has(e.skills)) {
      body.push(h("div", { class: "tag-columns" }, [
        has(e.tools) ? h("section", null, [h("p", { class: "mini-label", text: "Tools & methods" }), tagList(e.tools)]) : null,
        has(e.skills) ? h("section", null, [h("p", { class: "mini-label", text: "Skills" }), tagList(e.skills)]) : null
      ]));
    }
    if (e.photo && has(e.photo.src)) body.push(h("section", { class: "detail__section detail__photo", "aria-label": "Photographic evidence" }, evidencePhoto(e.photo)));
    var photoPair = gallery(e.photos, { pair: true, portrait: e.photosShape === "portrait" });
    if (photoPair) body.push(h("section", { class: "detail__section detail__photo", "aria-label": "Photographic evidence" }, photoPair));
    if (has(e.impact)) {
      var impact = h("section", { class: "detail__section" }, [h("h3", { text: "Impact" }), h("div", { class: "detail__impact" }, h("p", { text: e.impact }))]);
      if (has(e.impactMetrics)) impact.appendChild(h("div", { class: "stat-row" }, e.impactMetrics.map(function (m) {
        return h("div", { class: "stat" }, [h("span", { class: "stat__value", text: m.value }), h("span", { class: "stat__label", text: m.label }), has(m.note) ? h("span", { class: "stat__note", text: m.note }) : null]);
      })));
      if (has(e.progression) && e.progression.length === 2) impact.appendChild(h("div", { class: "progression", "aria-label": "Progression in responsibility" }, [
        h("div", null, [h("span", { text: e.progression[0].date }), h("strong", { text: e.progression[0].role })]),
        h("span", { "aria-hidden": "true", text: "→" }),
        h("div", null, [h("span", { text: e.progression[1].date }), h("strong", { text: e.progression[1].role })])
      ]));
      if (has(e.impactNote)) impact.appendChild(h("p", { class: "detail__note", text: e.impactNote }));
      body.push(impact);
    }
    if (has(e.contributions)) {
      body.push(h("section", { class: "detail__section" }, [
        h("h3", { text: e.contributionsHeading || "Key Contributions" }),
        h("ul", { class: "contrib" }, e.contributions.map(function (c) {
          return h("li", null, [has(c.title) ? h("strong", { text: c.title }) : null, c.text,
            c.image ? gallery([c.image], { wide: true }) : null]);
        }))
      ]));
    }
    (e.groups || []).forEach(function (g) {
      body.push(h("section", { class: "activity-group" }, [
        h("h3", { text: g.heading }),
        gallery(g.images, { pair: true }),
        h("div", null, g.activities.map(function (a) {
          var scopeLabel = { individual: "My contribution", project: "Project-level", event: "Event-wide" };
          return h("div", { class: "activity" }, [
            h("h4", { text: a.name }),
            has(a.metrics) ? h("ul", { class: "activity__metrics" + (a.metrics.length > 1 ? " activity__metrics--grid" : ""), style: "--cols:" + a.metrics.length }, a.metrics.map(function (m) {
              return h("li", null, [h("strong", { text: m.value }), " " + m.label, m.scope ? h("em", { text: scopeLabel[m.scope] || "" }) : null]);
            })) : null,
            has(a.scope) ? h("p", { text: a.scope }) : null,
            has(a.role) ? h("p", null, [h("span", { class: "activity__label", text: "My role · " }), a.role]) : null,
            gallery(a.images, { pair: true }),
            has(a.link) ? h("a", { class: "text-link post-link", href: a.link, target: "_blank", rel: "noopener noreferrer",
              "aria-label": (a.linkLabel || "View official event post") + ": " + a.name + " (opens in a new tab)" },
              [a.linkLabel || "View official event post", icon("open")]) : null
          ]);
        }))
      ]));
    });
    var gal = gallery(e.gallery);
    if (gal) body.push(h("section", { class: "detail__section" }, [h("h3", { text: "Evidence gallery" }), gal]));
    if (has(e.takeaway)) body.push(h("section", { class: "detail__section" }, [h("h3", { text: e.takeawayHeading || "Professional Takeaway" }), h("p", { class: "takeaway", text: e.takeaway })]));
    if (e.recognition && has(e.recognition.text)) body.push(h("section", { class: "detail__section" }, [h("h3", { text: "Recognition" }),
      h("blockquote", { class: "recognition" }, [h("p", { text: e.recognition.text }), has(e.recognition.attribution) ? h("footer", { text: "— " + e.recognition.attribution }) : null])]));
    body.push(relatedCaps(e.id));
    return body;
  }

  function openDetail(id, via) {
    var ref = REG[id]; if (!ref) return false;
    if (!dialog.open) {
      detail.opener = document.activeElement;
      detail.scrollY = window.scrollY;
      detail.closing = false;
      releaseHold();
      manualRestore(true);
    }
    detail.id = id; detail.via = via;
    var b = $("#detailBody"); b.innerHTML = "";
    append(b, ref.kind === "project" ? renderProjectDetail(ref.item) : renderExperienceDetail(ref.item));
    if (!dialog.open) showModal(dialog);
    $("#detailScroll").scrollTop = 0; // after showing: a hidden element ignores scroll changes
    closeMenu();
    focusNoScroll($("#detailClose"));
    syncUI();
    return true;
  }

  function unloadFrames() {
    if (document.fullscreenElement && dialog.contains(document.fullscreenElement) && document.exitFullscreen) document.exitFullscreen();
    if (expandedViewer) expandedViewer.off();
    $$("iframe", dialog).forEach(function (f) { f.remove(); }); // unload any open PDF
  }

  function finishClose() {
    clearTimeout(detail.closeTimer);
    if (!dialog.open && !detail.id) { detail.closing = false; return; }
    if (lightbox.open) lightbox.close();
    unloadFrames();
    var opener = detail.opener, y = detail.scrollY, id = detail.id, via = detail.via, then = detail.afterClose;
    detail.id = null; detail.via = null; detail.opener = null; detail.afterClose = null;
    if (dialog.open) dialog.close(); // the browser's own focus return happens here; we override it below
    detail.closedAt = Date.now(); detail.lastOpener = then ? null : opener;
    syncUI(); // removes body.is-locked: normal document scrolling is back from here
    if (then) {
      // Intentional navigation (capability link) owns scroll and focus, so the old position
      // is NOT restored. Run it on the next frame, after the close has settled.
      jumpTo(y); // undo any shift caused by the dialog's focus return before the smooth scroll starts
      requestAnimationFrame(function () { detail.closing = false; manualRestore(false); then(); });
      return;
    }
    if (via === "direct") {
      // opened from a shared link: there is no earlier position, so land on the item's section
      var sec = REG[id] ? REG[id].section : "home";
      replaceHash("#" + sec);
      var target = document.getElementById(sec);
      if (target) { jumpTo(window.scrollY + target.getBoundingClientRect().top - navOffset()); var t = target.querySelector("h2"); if (t) { t.setAttribute("tabindex", "-1"); focusNoScroll(t); } }
      detail.closing = false; manualRestore(false);
      return;
    }
    // normal dismissal (X, Escape, backdrop, browser Back): put the page back exactly where it was
    var restore = function () {
      if (Math.abs(window.scrollY - y) > 1) jumpTo(y);
      if (opener && document.contains(opener) && document.activeElement !== opener) focusNoScroll(opener);
    };
    restore();
    holdScroll(y, 700);
    // once layout has settled (scrollbar back, fonts/images reflowed), check again
    requestAnimationFrame(function () {
      restore();
      requestAnimationFrame(function () { restore(); detail.closing = false; manualRestore(false); });
    });
  }
  function navOffset() {
    var hdr = $(".site-header");
    return (hdr ? hdr.getBoundingClientRect().height : 68) + 12;
  }

  function requestClose() {
    if (!dialog.open || detail.closing) return; // ignore repeated X / Escape / backdrop requests
    detail.closing = true;
    unloadFrames(); // an embedded PDF must not take part in the history traversal below
    if (detail.via === "push" && history.state && history.state.detail === detail.id) {
      history.back(); // popstate finishes the close
      // safety net: if the traversal never arrives (blocked or swallowed), close anyway
      detail.closeTimer = setTimeout(function () { if (dialog.open) { detail.via = "push-closed"; finishClose(); } }, 600);
    }
    else finishClose();
  }

  function pushHash(hash, state) {
    try { history.pushState(state, "", hash); return true; } catch (e) { return false; }
  }
  function replaceHash(hash) {
    try { history.replaceState(null, "", hash); } catch (e) { /* file:// in some browsers */ }
  }

  function openFromUser(id) {
    if (!REG[id]) return;
    if (dialog.open && detail.via === "push") {
      // swap content inside the same window, keeping a single history entry
      try { history.replaceState({ detail: id }, "", "#" + id); } catch (e) { }
      openDetail(id, "push");
      return;
    }
    var pushed = pushHash("#" + id, { detail: id });
    openDetail(id, pushed ? "push" : "local");
  }

  window.addEventListener("popstate", function () {
    var id = location.hash.slice(1);
    if (REG[id] && !detail.closing) { if (detail.id !== id || !dialog.open) openDetail(id, "push"); }
    else if (dialog.open) { detail.via = "push-closed"; finishClose(); }
  });

  $("#detailClose").addEventListener("click", requestClose);
  dialog.addEventListener("cancel", function (e) { e.preventDefault(); if (expandedViewer) { expandedViewer.off(); return; } requestClose(); });
  dialog.addEventListener("click", function (e) { if (e.target === dialog) requestClose(); });

  // focus trap for dialogs (in addition to native modal inertness)
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    var d = lightbox.open ? lightbox : dialog.open ? dialog : null;
    if (!d) return;
    var f = $$('button, a[href], iframe, [tabindex]:not([tabindex="-1"])', d).filter(function (x) { return x.offsetParent !== null || x === document.activeElement; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || !d.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (document.activeElement === last || !d.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
  });

  // delegated clicks: evidence buttons, capability links, lightbox triggers
  document.addEventListener("click", function (e) {
    var lb = e.target.closest("[data-lightbox]");
    if (lb) { openLightbox(lb); return; }
    var op = e.target.closest("[data-open]");
    if (op) { e.preventDefault(); openFromUser(op.getAttribute("data-open")); return; }
    var cl = e.target.closest("[data-cap-link]");
    if (cl) {
      var idx = +cl.getAttribute("data-cap-link");
      var go = function () { goToCapability(idx); };
      // close through the normal path (history.back() → popstate → finishClose for pushed
      // windows, finishClose directly otherwise); finishClose then runs `go`
      if (dialog.open) { detail.afterClose = go; requestClose(); } else go();
    }
  });

  // select a capability and bring the Capability Compass into view
  // (scroll-padding-top on <html> keeps the heading clear of the sticky header)
  function goToCapability(idx) {
    buildCompass.select(idx, false);
    replaceHash("#capabilities");
    var sec = $("#capabilities"), target = sec;
    // stacked layout (phones): the capability text sits below the compass and would start
    // off-screen, so land on the capability buttons just above it instead
    if ($("#capPanel").getBoundingClientRect().top - sec.getBoundingClientRect().top > window.innerHeight * 0.6) {
      var alt = $(".compass-tabs");
      target = alt && alt.getClientRects().length ? alt : $("#capPanel");
    }
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    // focus the visible control for this capability (compass tab on wide screens, button list on phones)
    var id = C.capabilities[idx].id;
    var t = document.getElementById("cap-tab-" + id);
    if (!t || !t.getClientRects().length) t = $('.compass-tabs [data-cap="' + idx + '"]') || t;
    if (t) { try { t.focus({ preventScroll: true }); } catch (err) { } }
  }

  /* =================================================================
     NAVIGATION, PROGRESS, ACTIVE SECTION, MOBILE MENU
     ================================================================= */
  var toggle = $("#navToggle"), menu = $("#navMenu");
  function closeMenu() {
    if (!menu.classList.contains("is-open")) return;
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    syncUI();
  }
  toggle.addEventListener("click", function () {
    // the menu button sits under the window's close button on small screens: ignore the
    // second click of a double-click that has just closed a window
    if (Date.now() - detail.closedAt < 500) {
      if (detail.lastOpener && document.contains(detail.lastOpener)) focusNoScroll(detail.lastOpener);
      return;
    }
    var open = !menu.classList.contains("is-open");
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    syncUI();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("is-open")) { closeMenu(); toggle.focus(); }
  });
  document.addEventListener("click", function (e) {
    if (menu.classList.contains("is-open") && !e.target.closest(".nav")) closeMenu();
  });

  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-nav]");
    if (!a) return;
    var hash = a.getAttribute("href");
    var target = hash && document.getElementById(hash.slice(1));
    if (!target) return;
    e.preventDefault();
    closeMenu();
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    replaceHash(hash);
    // move focus for keyboard and screen-reader users without jumping
    var focusEl = hash === "#home" ? $("#heroName") : target.querySelector("h2") || target;
    focusEl.setAttribute("tabindex", "-1");
    setTimeout(function () { try { focusEl.focus({ preventScroll: true }); } catch (err) { } }, reduceMotion ? 0 : 450);
  });

  var navLinks = $$(".nav__menu a[data-section]");
  var sectionIds = ["home", "about", "projects", "journey", "capabilities", "skills", "contact"];
  var progressBar = $("#progressBar");
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      progressBar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ")";
      // active section: last section whose top has passed 35% of the viewport
      var line = window.innerHeight * 0.35, current = "home";
      sectionIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      });
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) current = "contact";
      navLinks.forEach(function (a) {
        if (a.getAttribute("data-section") === current) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
      if (!("IntersectionObserver" in window)) fallbackCTA();
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  /* =================================================================
     FLOATING CTA
     ================================================================= */
  var cta = $("#cta");
  var ctaState = { pastHero: false, contactVisible: false, dismissed: false };
  try { ctaState.dismissed = sessionStorage.getItem("bb-cta-dismissed") === "1"; } catch (e) { }
  function syncUI() {
    var modal = dialog.open || lightbox.open;
    document.body.classList.toggle("is-locked", !!modal);
    var show = ctaState.pastHero && !ctaState.contactVisible && !modal && !menu.classList.contains("is-open") && !ctaState.dismissed;
    ctaState.shown = show;
    if (show) { cta.hidden = false; requestAnimationFrame(function () { if (ctaState.shown) cta.classList.remove("is-hidden"); }); }
    else { cta.classList.add("is-hidden"); }
    cta.setAttribute("aria-hidden", show ? "false" : "true");
    $$("a, button", cta).forEach(function (x) { if (show) x.removeAttribute("tabindex"); else x.setAttribute("tabindex", "-1"); });
  }
  function fallbackCTA() {
    var hero = $("#home").getBoundingClientRect(), contact = $("#contact").getBoundingClientRect();
    ctaState.pastHero = hero.bottom <= 0;
    ctaState.contactVisible = contact.top < window.innerHeight && contact.bottom > 0;
    syncUI();
  }
  function initCTA() {
    cta.classList.add("is-hidden");
    $("#ctaDismiss").addEventListener("click", function () {
      ctaState.dismissed = true;
      try { sessionStorage.setItem("bb-cta-dismissed", "1"); } catch (e) { }
      syncUI();
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (en) { ctaState.pastHero = !en.isIntersecting && en.boundingClientRect.top < 0; });
        syncUI();
      }, { threshold: 0 }).observe($("#home"));
      new IntersectionObserver(function (es) {
        es.forEach(function (en) { ctaState.contactVisible = en.isIntersecting; });
        syncUI();
      }, { threshold: 0 }).observe($("#contact"));
    } else fallbackCTA();
  }

  /* =================================================================
     ENTRANCE ANIMATIONS (optional polish)
     ================================================================= */
  function initReveal() {
    var els = $$(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach(function (x) { x.classList.add("is-visible"); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (x) { io.observe(x); });
  }

  /* =================================================================
     INIT
     ================================================================= */
  function init() {
    renderMeta();
    renderHero();
    renderAbout();
    buildMap();
    renderProjects();
    renderJourney();
    buildCompass();
    renderSkills();
    renderContact();
    initCTA();
    initReveal();
    onScroll();

    // deep links on first load
    var id = decodeURIComponent(location.hash.slice(1));
    if (REG[id]) {
      var sec = document.getElementById(REG[id].section);
      if (sec) sec.scrollIntoView({ behavior: "auto" });
      openDetail(id, "direct");
    } else if (id && document.getElementById(id)) {
      document.getElementById(id).scrollIntoView({ behavior: "auto" });
    }
  }
  init();
})();

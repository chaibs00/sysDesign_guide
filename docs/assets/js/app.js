/* Builds the chrome (header, sidebar, TOC, search) on every page from
   window.SITE, so adding a page only means editing nav.js + the file itself. */

(function () {
  var self = document.currentScript.src;
  var BASE = self.replace(/assets\/js\/app\.js(\?.*)?$/, "");

  var SITE = window.SITE;
  var flat = [];
  SITE.sections.forEach(function (s) {
    s.pages.forEach(function (p) {
      flat.push({ href: s.id + "/" + p[0], title: p[1], section: s.title, sid: s.id });
    });
  });

  /* ---------- where are we ---------- */
  var here = decodeURIComponent(location.pathname);
  var rel = here.indexOf(new URL(BASE, location.href).pathname) === 0
    ? here.slice(new URL(BASE, location.href).pathname.length)
    : here.replace(/^\//, "");
  if (rel === "") rel = "index.html";
  if (rel.slice(-1) === "/") rel += "index.html";
  var current = flat.findIndex(function (p) { return p.href === rel; });

  /* ---------- theme ---------- */
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    store.set("sdg-theme", t);
  }
  applyTheme(store.get("sdg-theme") ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

  /* ---------- icons ---------- */
  var I = {
    logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="color:var(--iris)"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M10 6.5h4.5a2 2 0 0 1 2 2V14M6.5 10v4.5a2 2 0 0 0 2 2H14"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="15" height="15"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>',
    gh: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 6.6 2 12.2c0 4.5 2.9 8.3 6.8 9.7.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.4-3.4-1.4-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.2-4.6-5.2 0-1.1.4-2 1-2.8-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9 9 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.8 1 1.7 1 2.8 0 4-2.4 4.9-4.6 5.2.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5 3.9-1.4 6.8-5.2 6.8-9.7C22 6.6 17.5 2 12 2Z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    chev: '<svg class="side__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>'
  };

  /* ---------- header ---------- */
  var hdr = document.createElement("header");
  hdr.className = "hdr";
  hdr.innerHTML =
    '<button class="icon-btn hdr__menu" id="menuBtn" aria-label="Show sections" aria-expanded="false">' + I.menu + "</button>" +
    '<a class="hdr__brand" href="' + BASE + 'index.html"><span class="mark">' + I.logo + "</span>" +
    SITE.name + '<span class="suffix">' + SITE.suffix + "</span></a>" +
    '<div class="hdr__spacer"></div>' +
    '<button class="search-btn" id="searchBtn">' + I.search +
    "<span>Search the guide</span><span class='k'><kbd>Ctrl</kbd> <kbd>K</kbd></span></button>" +
    '<a class="icon-btn" href="' + BASE + 'index.html" aria-label="Home">' + I.home + "</a>" +
    '<button class="icon-btn" id="themeBtn" aria-label="Switch theme"></button>' +
    '<a class="icon-btn" href="' + SITE.repo + '" aria-label="Source on GitHub" rel="noopener">' + I.gh + "</a>";
  document.body.prepend(hdr);

  var themeBtn = hdr.querySelector("#themeBtn");
  function paintThemeBtn() {
    themeBtn.innerHTML = document.documentElement.dataset.theme === "dark" ? I.sun : I.moon;
  }
  paintThemeBtn();
  themeBtn.onclick = function () {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    paintThemeBtn();
  };

  /* ---------- sidebar ---------- */
  // var side = document.querySelector(".side");
  // if (!side) hdr.querySelector("#menuBtn").style.display = "none";
  // if (side) {
  //   var openState = {};
  //   try { openState = JSON.parse(store.get("sdg-open") || "{}"); } catch (e) {}
  //   var currentSid = current > -1 ? flat[current].sid : null;

  //   side.innerHTML = SITE.sections.map(function (s) {
  //     var open = s.id === currentSid || openState[s.id] === true;
  //     return '<div class="side__sec" data-id="' + s.id + '" data-open="' + open + '">' +
  //       '<button class="side__toggle" aria-expanded="' + open + '">' + I.chev + "<span>" + s.title + "</span></button>" +
  //       '<ul class="side__list">' + s.pages.map(function (p) {
  //         var href = s.id + "/" + p[0];
  //         var cur = href === rel ? ' aria-current="page"' : "";
  //         return '<li><a href="' + BASE + href + '"' + cur + ">" + p[1] + "</a></li>";
  //       }).join("") + "</ul></div>";
  //   }).join("");

  //   side.addEventListener("click", function (e) {
  //     var btn = e.target.closest(".side__toggle");
  //     if (!btn) return;
  //     var sec = btn.parentElement;
  //     var open = sec.dataset.open !== "true";
  //     sec.dataset.open = open;
  //     btn.setAttribute("aria-expanded", open);
  //     openState[sec.dataset.id] = open;
  //     store.set("sdg-open", JSON.stringify(openState));
  //   });

  //   var mq = window.matchMedia("(max-width: 900px)");
  //   function syncSide() { side.hidden = mq.matches; }
  //   syncSide();
  //   mq.addEventListener("change", syncSide);
  //   hdr.querySelector("#menuBtn").onclick = function () {
  //     side.hidden = !side.hidden;
  //     this.setAttribute("aria-expanded", !side.hidden);
  //   };
  //   var act = side.querySelector('[aria-current="page"]');
  //   if (act) act.scrollIntoView({ block: "center" });
  // }
    /* ---------- sidebar ---------- */
  var SEC_ICONS = {
    "foundations":  '<path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/>',
    "components":   '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    "data":         '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    "apis":         '<path d="M4 8h15l-4-4"/><path d="M20 16H5l4 4"/>',
    "patterns":     '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    "production":   '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01"/>',
    "security":     '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    "case-studies": '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/>',
    "interview":    '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7"/><path d="M12 17h.01"/>'
  };
  function secIcon(id) {
    return '<svg class="side__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (SEC_ICONS[id] || "") + "</svg>";
  }
  // I.panel = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/></svg>';

  var side = document.querySelector(".side");
  if (!side) hdr.querySelector("#menuBtn").style.display = "none";
  if (side) {
    var openState = {};
    try { openState = JSON.parse(store.get("sdg-open") || "{}"); } catch (e) {}
    var currentSid = current > -1 ? flat[current].sid : null;

    side.innerHTML =
      // '<div class="side__top"><button class="side__collapse" id="sideCollapse" aria-label="Collapse sidebar" aria-expanded="true">' + I.panel + "</button></div>" +
      SITE.sections.map(function (s) {
        var open = s.id === currentSid || openState[s.id] === true;
        return '<div class="side__sec" data-id="' + s.id + '" data-open="' + open + '" style="--sec:' + s.color + '">' +
          '<button class="side__toggle" aria-expanded="' + open + '" title="' + s.title + '">' +
            secIcon(s.id) + '<span class="side__label">' + s.title + "</span>" + I.chev +
          "</button>" +
          '<ul class="side__list">' + s.pages.map(function (p) {
            var href = s.id + "/" + p[0];
            var cur = href === rel ? ' aria-current="page"' : "";
            return '<li><a href="' + BASE + href + '"' + cur + ">" + p[1] + "</a></li>";
          }).join("") + "</ul></div>";
      }).join("");

    /* collapse / expand (remembered between pages) */
    // var collapseBtn = side.querySelector("#sideCollapse");
    // function setCollapsed(c) {
    //   document.documentElement.classList.toggle("side-collapsed", c);
    //   collapseBtn.setAttribute("aria-label", c ? "Expand sidebar" : "Collapse sidebar");
    //   collapseBtn.setAttribute("aria-expanded", String(!c));
    //   store.set("sdg-side", c ? "collapsed" : "open");
    // }
    // setCollapsed(store.get("sdg-side") === "collapsed");

    /* toggle sections */
    side.addEventListener("click", function (e) {
      var btn = e.target.closest(".side__toggle");
      if (!btn) return;
      var sec = btn.parentElement;
      var open = sec.dataset.open !== "true";
      sec.dataset.open = open;
      btn.setAttribute("aria-expanded", open);
      openState[sec.dataset.id] = open;
      store.set("sdg-open", JSON.stringify(openState));
    });

    var mq = window.matchMedia("(max-width: 900px)");
    function syncSide() { side.hidden = mq.matches; }
    syncSide();
    mq.addEventListener("change", syncSide);
    hdr.querySelector("#menuBtn").onclick = function () {
      side.hidden = !side.hidden;
      this.setAttribute("aria-expanded", !side.hidden);
    };
    var act = side.querySelector('[aria-current="page"]');
    if (act) act.scrollIntoView({ block: "center" });
  }

  /* ---------- on this page ---------- */
  var toc = document.querySelector(".toc");
  var heads = [].slice.call(document.querySelectorAll(".prose h2[id]"));
  if (toc && heads.length > 1) {
    toc.innerHTML = '<div class="toc__h">On this page</div><ul>' + heads.map(function (h) {
      return '<li><a href="#' + h.id + '">' + h.textContent + "</a></li>";
    }).join("") + "</ul>";
    var links = [].slice.call(toc.querySelectorAll("a"));
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle("active", a.hash === "#" + en.target.id); });
      });
    }, { rootMargin: "-70px 0px -75% 0px" });
    heads.forEach(function (h) { obs.observe(h); });
  }

  /* ---------- prev / next ---------- */
  var pagerHost = document.querySelector("[data-pager]");
  if (pagerHost && current > -1) {
    var prev = flat[current - 1], next = flat[current + 1];
    pagerHost.className = "pager";
    var sec = SITE.sections.find(function (s) { return s.id === flat[current].sid; });
    if (sec) pagerHost.style.setProperty("--pg", sec.color);
    pagerHost.innerHTML =
      (prev ? '<a class="prev" href="' + BASE + prev.href + '"><span>Previous</span>' + prev.title + "</a>" : "<span></span>") +
      (next ? '<a class="next" href="' + BASE + next.href + '"><span>Next</span>' + next.title + "</a>" : "<span></span>");
  }

  /* ---------- search ---------- */
  var dlg = document.createElement("dialog");
  dlg.className = "sd";
  dlg.innerHTML = '<div class="sd__box"><input type="search" placeholder="Search pages…" aria-label="Search pages"><ul></ul></div>';
  document.body.appendChild(dlg);
  var input = dlg.querySelector("input"), list = dlg.querySelector("ul");

  function render(q) {
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    var hits = flat.filter(function (p) {
      var hay = (p.title + " " + p.section).toLowerCase();
      return terms.every(function (t) { return hay.indexOf(t) > -1; });
    }).slice(0, 12);
    list.innerHTML = hits.length
      ? hits.map(function (p) {
          return '<li><a href="' + BASE + p.href + '">' + p.title + "<small>" + p.section + "</small></a></li>";
        }).join("")
      : '<li class="empty">Nothing matches that yet. Try a shorter word.</li>';
  }
  render("");

  function openSearch() { if (!dlg.open) { dlg.showModal(); input.value = ""; render(""); input.focus(); } }
  hdr.querySelector("#searchBtn").onclick = openSearch;
  input.oninput = function () { render(this.value); };
  input.onkeydown = function (e) {
    if (e.key === "Enter") { var a = list.querySelector("a"); if (a) location.href = a.href; }
    if (e.key === "ArrowDown") { e.preventDefault(); var f = list.querySelector("a"); if (f) f.focus(); }
  };
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); }
  });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });

  
  /* ---------- landing cards ---------- */
  var cardHost = document.querySelector("[data-cards]");
  if (cardHost) {
    cardHost.className = "cards";
    cardHost.innerHTML = SITE.sections.map(function (s) {
      return '<a class="card" href="' + BASE + s.id + '/index.html">' +
        "<h3>" + s.title + "</h3>" +
        "<p>" + s.blurb + "</p>" +
        "</a>";
    }).join("");
  }



  // Each section PAGES (used in overview pages (index.html)) :
  // var pageList = document.querySelector("[data-pages]");

  // if (pageList) {
  //   var section = SITE.sections.find(function (s) {
  //     return location.pathname.includes("/" + s.id + "/");
  //   });

  //   if (section) {
  //     pageList.innerHTML = section.pages.slice(1).map(function (p) {
  //       return '<li><a href="' + p[0] + '">' + p[1] + "</a></li>";
  //     }).join("");
  //   }
  // }
  // Each section PAGES (used in overview pages (index.html))
  // Each section PAGES (used in overview pages)
  var pageList = document.querySelector("[data-pages]");

  if (pageList) {
    var section = SITE.sections.find(function (s) {
      return location.pathname.includes("/" + s.id + "/");
    });

    if (section) {
      pageList.style.setProperty("--page-color", section.color);

      pageList.innerHTML = section.pages.slice(1).map(function (p) {
        return '<li><a href="' + p[0] + '">' + p[1] + "</a></li>";
      }).join("");
    }
  }


})();

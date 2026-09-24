/* =========================================================================
   resources.js — data + renderer for resources.html
   To add something: add one object to the right array. Nothing else.

   Book fields
     title, author   required
     isbn            optional. Cover comes from Open Library; if it has no
                     cover, a typographic cover is drawn instead.
     rating          0–5, halves allowed (4.5). Your own rating.
     level           "Beginner" | "Intermediate" | "Advanced"
     why             one short line
   ========================================================================= */

var RESOURCES = {

  shelves: [
    {
      id: "sysdesign",
      title: "System design",
      note: "Start here. These map directly to the sections of this guide.",
      books: [
        { title: "System Design Interview, Vol. 1", author: "Alex Xu", isbn: "9798664653403",
          rating: 5, level: "Beginner",
          why: "The friendliest entry point. Short case studies and lots of diagrams." },
        { title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", isbn: "9781449373320",
          rating: 5, level: "Intermediate",
          why: "Databases, replication and scale in plain language. The core book." },
        { title: "System Design Interview, Vol. 2", author: "Alex Xu, Sahn Lam", isbn: "9781736049112",
          rating: 4.5, level: "Intermediate",
          why: "More case studies, one step harder than volume 1." },
        { title: "Understanding Distributed Systems", author: "Roberto Vitillo",
          rating: 4.5, level: "Intermediate",
          why: "Short and practical: networking, coordination, scaling, resilience." },
        { title: "Database Internals", author: "Alex Petrov", isbn: "9781492040347",
          rating: 4, level: "Advanced",
          why: "How storage engines and distributed databases really work." }
      ]
    },
    {
      id: "architecture",
      title: "Software architecture",
      note: "For the road from developer to architect.",
      books: [
        { title: "The Pragmatic Programmer", author: "Andy Hunt, Dave Thomas", isbn: "9780135957059",
          rating: 5, level: "Beginner",
          why: "Habits that keep you useful at every career stage." },
        { title: "The Clean Coder", author: "Robert C. Martin", isbn: "9780137081073",
          rating: 4, level: "Beginner",
          why: "Owning mistakes, defending estimates, professional habits." },
        { title: "Head First Design Patterns", author: "Eric Freeman, Elisabeth Robson", isbn: "9781492078005",
          rating: 4.5, level: "Beginner",
          why: "Patterns explained simply. You learn where they fit." },
        { title: "Head First Software Architecture", author: "Raju Gandhi, Mark Richards, Neal Ford", isbn: "9781098134358",
          rating: 4, level: "Beginner",
          why: "The first step from features to systems." },
        { title: "Patterns of Enterprise Application Architecture", author: "Martin Fowler", isbn: "9780321127426",
          rating: 4, level: "Intermediate",
          why: "The reference for problems you hit in almost every app." },
        { title: "Domain-Driven Design", author: "Eric Evans", isbn: "9780321125217",
          rating: 4.5, level: "Advanced",
          why: "Modeling messy business rules without drowning." },
        { title: "Building Evolutionary Architectures", author: "Neal Ford, Rebecca Parsons, Patrick Kua", isbn: "9781492097549",
          rating: 3.5, level: "Advanced",
          why: "Design for change. Fitness functions keep it honest." },
        { title: "Building Microservices", author: "Sam Newman", isbn: "9781492034025",
          rating: 4.5, level: "Intermediate",
          why: "Read when you are sure you need them. Every chapter is a trade-off." },
        { title: "Enterprise Architecture Patterns", author: "Thierry Perroud, Reto Inversini",
          rating: 3.5, level: "Advanced",
          why: "Architecture across a whole company, past one system." }
      ]
    }
  ],

  channels: [
    { name: "ByteByteGo", who: "Alex Xu", url: "https://www.youtube.com/@ByteByteGo", tag: "Free",
      why: "Short animated explainers of core concepts." },
    { name: "Hussein Nasser", url: "https://www.youtube.com/@hnasr", tag: "Free",
      why: "Deep dives on networking, databases and backends." },
    { name: "Gaurav Sen", url: "https://www.youtube.com/@gkcs", tag: "Free",
      why: "Classic system design walkthroughs." },
    { name: "Arpit Bhayani", url: "https://www.youtube.com/@AsliEngineering", tag: "Free",
      why: "Real engineering-blog breakdowns and internals." },
    { name: "Hello Interview", url: "https://www.youtube.com/@hello_interview", tag: "Free",
      why: "Mock interviews run by ex-FAANG interviewers." }
  ],

  reading: [
    { name: "The System Design Newsletter", who: "Neo Kim", url: "https://newsletter.systemdesign.one", tag: "Newsletter",
      why: "Real-world systems explained in one short read." },
    { name: "ByteByteGo Newsletter", who: "Alex Xu", url: "https://blog.bytebytego.com", tag: "Newsletter",
      why: "Weekly visual breakdowns." },
    { name: "Martin Fowler", url: "https://martinfowler.com", tag: "Blog",
      why: "Patterns and architecture articles, the originals." },
    { name: "High Scalability", url: "https://highscalability.com", tag: "Blog",
      why: "Years of architecture case studies." },
    { name: "Netflix Tech Blog", url: "https://netflixtechblog.com", tag: "Blog",
      why: "How a very large system actually runs." },
    { name: "Cloudflare Blog", url: "https://blog.cloudflare.com", tag: "Blog",
      why: "Networking, DNS, DDoS and incident write-ups." }
  ],
};


/* =========================================================================
   Renderer
   ========================================================================= */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };

  /* stars: grey row underneath, coloured row clipped to the rating ------- */
  var STAR = '<svg viewBox="0 0 20 20"><path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z"/></svg>';
  var FIVE = STAR + STAR + STAR + STAR + STAR;
  function stars(r) {
    if (r == null) return "";
    return (
      '<span class="stars" role="img" aria-label="Rated ' + r + ' out of 5">' +
        '<span class="stars__base">' + FIVE + '</span>' +
        '<span class="stars__fill" style="width:' + (r / 5 * 100) + '%">' + FIVE + '</span>' +
      '</span>' +
      '<span class="stars__num">' + r.toFixed(1) + '</span>'
    );
  }

  function cover(b) {
    var img = b.isbn
      ? '<img loading="lazy" alt="" src="https://covers.openlibrary.org/b/isbn/' + b.isbn +
        '-M.jpg?default=false" onerror="this.remove()">'
      : "";
    return (
      '<div class="cover">' +
        '<div class="cover__type"><b>' + esc(b.title) + '</b><span>' + esc(b.author) + '</span></div>' +
        img +
      '</div>'
    );
  }

  function level(l) {
    return l ? '<span class="lvl lvl--' + l.toLowerCase() + '">' + esc(l) + '</span>' : "";
  }

  /* bookstore: every book is one card --------------------------------- */
  var LEVELS = { Beginner: 0, Intermediate: 1, Advanced: 2 };
  var books = [];
  RESOURCES.shelves.forEach(function (s) {
    s.books.forEach(function (b) {
      books.push({ b: b, topic: s.id, topicName: s.title, order: books.length });
    });
  });

  function card(x) {
    var b = x.b;
    return (
      '<li class="pick" data-shelf="' + x.topic + '">' +
        '<span class="pick__topic">' + esc(x.topicName) + '</span>' +
        cover(b) +
        '<div class="pick__body">' +
          '<h3>' + esc(b.title) + '</h3>' +
          '<p class="by">' + esc(b.author) + '</p>' +
          '<div class="meta">' + stars(b.rating) + level(b.level) + '</div>' +
          '<p class="why">' + esc(b.why) + '</p>' +
        '</div>' +
      '</li>'
    );
  }

  var store = $("#store"), sortSel = $("#sortBooks"), topic = "all";

  function renderStore() {
    if (!store) return;
    var list = books.filter(function (x) { return topic === "all" || x.topic === topic; });
    var by = sortSel ? sortSel.value : "order";
    list.sort(function (a, z) {
      if (by === "rating") return (z.b.rating || 0) - (a.b.rating || 0) || a.order - z.order;
      if (by === "level")  return LEVELS[a.b.level] - LEVELS[z.b.level] || a.order - z.order;
      return a.order - z.order;
    });
    store.innerHTML = list.map(card).join("");
  }

  document.querySelectorAll("#filterTopic button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      topic = btn.dataset.topic;
      document.querySelectorAll("#filterTopic button").forEach(function (o) {
        o.setAttribute("aria-pressed", o === btn ? "true" : "false");
      });
      renderStore();
    });
  });
  if (sortSel) sortSel.addEventListener("change", renderStore);
  renderStore();

  /* channels, reading, courses ----------------------------------------- */
  var ICONS = {
    video:  '<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path class="solid" d="M10 9l5 3-5 3z"/></svg>',
    read:   '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6 8.5-6"/></svg>',
    course: '<svg viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/></svg>'
  };
  var ARROW = '<svg class="res__go" viewBox="0 0 16 16"><path d="M5 11L11 5M6 5h5v5"/></svg>';

  function item(kind) {
    return function (r) {
      return (
        '<li><a class="res" href="' + esc(r.url) + '" target="_blank" rel="noopener">' +
          '<span class="res__icon" aria-hidden="true">' + ICONS[kind] + '</span>' +
          '<span class="res__body">' +
            '<span class="res__top"><b>' + esc(r.name) + '</b>' +
              (r.tag ? '<span class="res__tag">' + esc(r.tag) + '</span>' : '') +
            '</span>' +
            (r.who ? '<span class="res__who">by ' + esc(r.who) + '</span>' : '') +
            '<span class="res__why">' + esc(r.why) + '</span>' +
          '</span>' +
          ARROW +
        '</a></li>'
      );
    };
  }

  [["#channels", "channels"], ["#reading", "reading"], ["#courses", "courses"]].forEach(function (p) {
    var el = $(p[0]);
    if (el) el.innerHTML = RESOURCES[p[1]].map(item(el.dataset.kind)).join("");
  });
})();
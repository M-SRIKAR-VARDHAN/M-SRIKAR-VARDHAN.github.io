/* =======================================================
   Srikar Vardhan — shared renderer (browser + Node)
   Pure functions: data in -> HTML string out.
   Used by app.js at runtime and by build.js to prerender
   static HTML for SEO. Keep this the ONLY place that knows
   what a card/publication looks like.
   ======================================================= */
(function (root) {
  "use strict";

  function esc(s) { return String(s == null ? "" : s); }
  function isExternal(href) { return /^https?:/i.test(href || ""); }
  function repoUrl(p, GH) {
    return p.href || p.url || (p.repo ? "https://github.com/" + GH + "/" + p.repo : null);
  }

  function noArrow(s) { return String(s || "").replace(/\s*→\s*$/, ""); }

  function projectCard(p, opts, GH) {
    opts = opts || {};
    var title = opts.short && p.shortTitle ? p.shortTitle : p.title;
    var desc = opts.short && p.shortDesc ? p.shortDesc : p.desc;
    var cta = noArrow(opts.short && p.ctaShort ? p.ctaShort : p.cta);
    var href = repoUrl(p, GH);

    var stars = "";
    if (p.starsLabel) {
      stars = '<span class="row-stars">' + esc(p.starsLabel) + "</span>";
    } else if (typeof p.stars === "number") {
      stars = '<span class="row-stars"' + (p.repo ? ' data-star-repo="' + esc(p.repo) + '"' : "") + ">" + p.stars + " stars</span>";
    } else if (p.repo) {
      stars = '<span class="row-stars" data-star-repo="' + esc(p.repo) + '" hidden></span>';
    }
    var tags = (p.tags || []).join(", ");
    var attrs = href ? ' href="' + esc(href) + '"' + (isExternal(href) ? ' target="_blank" rel="noopener"' : "") : "";

    return '<a class="row"' + attrs + ">" +
      '<h3 data-row-title>' + esc(title) + "</h3>" +
      '<p class="row-desc">' + esc(desc) + "</p>" +
      '<div class="row-meta">' + stars +
        (tags ? '<span class="row-tags">' + esc(tags) + "</span>" : "") +
        (cta ? '<span class="row-go">' + esc(cta) + "</span>" : "") +
      "</div></a>";
  }

  function pubEntry(pub) {
    var links = (pub.links || []).map(function (l) {
      return '<a class="btn sm" href="' + esc(l.href) + '"' +
        (isExternal(l.href) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(l.label) + "</a>";
    }).join("");
    var first = pub.group === "first";
    return '<article class="pub">' +
      '<div class="pub-year">' + esc(pub.year) + "</div>" +
      "<div>" +
        (pub.flag ? '<p class="pub-flag' + (first ? " first" : "") + '">' + (first ? "<mark>" + esc(pub.flag) + "</mark>" : esc(pub.flag)) + "</p>" : "") +
        "<h3>" + esc(pub.title) + "</h3>" +
        '<div class="authors">' + (pub.authorsHtml || "") + "</div>" +
        '<div class="venue">' + esc(pub.venue) + "</div>" +
        '<p class="summary">' + esc(pub.summary) + "</p>" +
        (links ? '<div class="actions">' + links + "</div>" : "") +
      "</div>" +
    "</article>";
  }

  // compact list for the home page: newest papers first
  function paperList(SITE, n) {
    return (SITE.research || []).slice(0, n).map(function (pub) {
      var venue = String(pub.venue || "").split(" · ")[0];
      return '<li><a href="research.html"><span class="pl-title">' + esc(pub.title) + "</span>" +
        '<span class="pl-venue">' + esc(venue) + "</span></a></li>";
    }).join("");
  }

  function factsHtml(SITE) {
    return (SITE.facts || []).map(function (f) {
      return "<li>" + (f.html || (f.count + (f.suffix || "") + " " + esc(f.label))) + "</li>";
    }).join("");
  }

  // Returns the inner HTML for a given data-render key.
  function renderKey(key, SITE, GH) {
    if (key === "facts") return factsHtml(SITE);
    if (key === "featured") {
      return (SITE.projects || []).filter(function (p) { return p.featured; })
        .map(function (p) { return projectCard(p, { short: true }, GH); }).join("");
    }
    var m = key.match(/^projects:(\w+)$/);
    if (m) {
      return (SITE.projects || []).filter(function (p) { return p.section === m[1]; })
        .map(function (p) { return projectCard(p, {}, GH); }).join("");
    }
    if (key === "papers") return paperList(SITE, 3);
    var r = key.match(/^pubs:(\w+)$/);
    if (r) {
      return (SITE.research || []).filter(function (p) { return p.group === r[1]; })
        .map(function (p) { return pubEntry(p); }).join("");
    }
    return "";
  }

  var RENDER = { renderKey: renderKey, projectCard: projectCard, pubEntry: pubEntry, paperList: paperList, factsHtml: factsHtml };
  if (root) root.RENDER = RENDER;
  if (typeof module !== "undefined" && module.exports) module.exports = RENDER;
})(typeof window !== "undefined" ? window : null);

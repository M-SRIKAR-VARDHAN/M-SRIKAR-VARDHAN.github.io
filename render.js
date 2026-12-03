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

  function projectCard(p, opts, GH) {
    opts = opts || {};
    var title = opts.short && p.shortTitle ? p.shortTitle : p.title;
    var desc = opts.short && p.shortDesc ? p.shortDesc : p.desc;
    var cta = opts.short && p.ctaShort ? p.ctaShort : p.cta;
    var href = repoUrl(p, GH);

    var starsHtml = "";
    if (p.starsLabel) {
      starsHtml = '<span class="stars">' + esc(p.starsLabel) + "</span>";
    } else if (typeof p.stars === "number") {
      var attr = p.repo ? ' data-star-repo="' + esc(p.repo) + '"' : "";
      starsHtml = '<span class="stars"' + attr + ">" + p.stars + " ★</span>";
    } else if (p.repo) {
      starsHtml = '<span class="stars" data-star-repo="' + esc(p.repo) + '" hidden></span>';
    }

    var tags = (p.tags || []).map(function (t) {
      return '<span class="tag">' + esc(t) + "</span>";
    }).join("");

    var attrs = href
      ? ' href="' + esc(href) + '"' + (isExternal(href) ? ' target="_blank" rel="noopener"' : "")
      : "";

    return '<a class="card reveal"' + attrs + ">" +
      '<div class="card-top"><h3>' + esc(title) + "</h3>" + starsHtml + "</div>" +
      '<div class="desc">' + esc(desc) + "</div>" +
      (tags ? '<div class="tags">' + tags + "</div>" : "") +
      (cta ? '<span class="go">' + esc(cta) + "</span>" : "") +
      "</a>";
  }

  function pubEntry(pub) {
    var links = (pub.links || []).map(function (l) {
      return '<a class="btn sm" href="' + esc(l.href) + '"' +
        (isExternal(l.href) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(l.label) + "</a>";
    }).join("");
    return '<div class="pub reveal">' +
      '<div class="pub-year">' + esc(pub.year) + "</div>" +
      '<div class="pub-body">' +
        (pub.flag ? '<span class="pub-flag">' + esc(pub.flag) + "</span>" : "") +
        "<h3>" + esc(pub.title) + "</h3>" +
        '<div class="authors">' + (pub.authorsHtml || "") + "</div>" +
        '<div class="venue' + (pub.venueReview ? " review" : "") + '">' + esc(pub.venue) + "</div>" +
        '<p class="summary">' + esc(pub.summary) + "</p>" +
        (links ? '<div class="pub-links btns">' + links + "</div>" : "") +
      "</div>" +
    "</div>";
  }

  function factsHtml(SITE) {
    return (SITE.facts || []).map(function (f) {
      if (f.html) return '<div class="fact reveal">' + f.html + "</div>";
      return '<div class="fact reveal"><b class="count" data-to="' + f.count + '"' +
        (f.live ? ' data-live="' + f.live + '"' : "") +
        '>0</b><span class="count-suffix">' + esc(f.suffix || "") + "</span> " + esc(f.label) + "</div>";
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
    var r = key.match(/^pubs:(\w+)$/);
    if (r) {
      return (SITE.research || []).filter(function (p) { return p.group === r[1]; })
        .map(function (p) { return pubEntry(p); }).join("");
    }
    return "";
  }

  var RENDER = { renderKey: renderKey, projectCard: projectCard, pubEntry: pubEntry, factsHtml: factsHtml };
  if (root) root.RENDER = RENDER;
  if (typeof module !== "undefined" && module.exports) module.exports = RENDER;
})(typeof window !== "undefined" ? window : null);

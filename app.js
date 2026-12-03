/* =======================================================
   Srikar Vardhan — portfolio runtime
   Re-renders content from data.js + render.js (so live
   data/motion work), pulls live GitHub stars, animates
   counters, and reveals sections on scroll.
   The static HTML is already prerendered by build.js, so
   the page is fully readable with JS off too.
   ======================================================= */
(function () {
  "use strict";
  var S = window.SITE || {};
  var R = window.RENDER;
  var GH = S.githubUser;

  /* ---------- mount: refresh every data-render container ---------- */
  function mount() {
    if (!R) return;
    document.querySelectorAll("[data-render]").forEach(function (host) {
      var html = R.renderKey(host.getAttribute("data-render"), S, GH);
      if (html) host.innerHTML = html;
    });
  }

  /* ---------- reveal on scroll (with stagger) ---------- */
  function setupReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (e) { e.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var sibs = Array.prototype.slice.call(e.target.parentNode.children);
        var i = sibs.indexOf(e.target);
        e.target.style.transitionDelay = Math.min(i, 6) * 70 + "ms";
        e.target.classList.add("in");
        io.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- animated number counter ---------- */
  function animateCount(node) {
    var to = parseInt(node.getAttribute("data-to"), 10) || 0;
    var start = null, dur = 1100;
    function step(ts) {
      if (start === null) start = ts;
      var t = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      node.textContent = Math.round(eased * to).toLocaleString();
      if (t < 1) { requestAnimationFrame(step); }
      else { node.classList.add("counted"); }
    }
    requestAnimationFrame(step);
  }
  function setupCounters() {
    var nodes = document.querySelectorAll(".count");
    if (!nodes.length) return;
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.textContent = n.getAttribute("data-to"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        animateCount(e.target);
        io.unobserve(e.target);
      });
    }, { threshold: 0.6 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ---------- live GitHub data ---------- */
  function loadGitHub() {
    if (!GH) return;
    fetch("https://api.github.com/users/" + GH + "/repos?per_page=100&sort=pushed")
      .then(function (res) { if (!res.ok) throw new Error("gh " + res.status); return res.json(); })
      .then(function (repos) {
        if (!Array.isArray(repos)) return;
        var byName = {}, totalStars = 0;
        repos.forEach(function (r) {
          byName[r.name.toLowerCase()] = r.stargazers_count;
          totalStars += r.stargazers_count || 0;
        });

        // per-card star counts (skip 0-star repos that have no baseline)
        document.querySelectorAll("[data-star-repo]").forEach(function (span) {
          var name = span.getAttribute("data-star-repo").toLowerCase();
          if (!(name in byName)) return;
          var count = byName[name];
          if (count > 0) {
            span.textContent = count + " ★";
            span.hidden = false;
            span.classList.add("live");
          }
        });

        // add manually-tracked, non-repo stars (none currently)
        (S.projects || []).forEach(function (p) {
          if (!p.repo && typeof p.stars === "number") totalStars += p.stars;
        });

        // update the live "total stars" fact
        var liveFact = document.querySelector('.count[data-live="stars"]');
        if (liveFact && totalStars > 0) {
          liveFact.setAttribute("data-to", totalStars);
          var suffix = liveFact.parentNode.querySelector(".count-suffix");
          if (suffix) suffix.textContent = ""; // exact number now, drop the "+"
          if (liveFact.classList.contains("counted")) liveFact.textContent = totalStars.toLocaleString();
        }
      })
      .catch(function () { /* offline / rate-limited: keep prerendered numbers */ });
  }

  /* ---------- mobile nav toggle ---------- */
  function setupNav() {
    var nav = document.querySelector("nav");
    var toggle = nav && nav.querySelector(".nav-toggle");
    if (!toggle) return;
    function close() { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll(".nav-links a").forEach(function (a) {
      a.addEventListener("click", close);
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  /* ---------- conference photos: one GSAP moment ----------
     Each frame opens from a clipped inset while the photo settles
     from a slight zoom. Photos are fully visible by default, so if
     GSAP fails to load or motion is reduced, nothing is hidden. */
  function setupConfMotion() {
    var g = window.gsap, ST = window.ScrollTrigger;
    var figs = document.querySelectorAll(".conf-fig");
    if (!g || !ST || !figs.length) return;
    g.registerPlugin(ST);
    var mm = g.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", function () {
      figs.forEach(function (fig, i) {
        var frame = fig.querySelector(".conf-frame");
        var img = fig.querySelector("img");
        var cap = fig.querySelector("figcaption");
        var tl = g.timeline({
          scrollTrigger: { trigger: fig, start: "top 88%", once: true },
          delay: (window.innerWidth > 760 ? i : 0) * 0.12
        });
        tl.from(frame, { clipPath: "inset(14% 10% 14% 10% round 4px)", duration: 1.1, ease: "expo.out" })
          .from(img, { scale: 1.14, duration: 1.4, ease: "expo.out" }, 0)
          .from(cap, { autoAlpha: 0, y: 8, duration: 0.6, ease: "power2.out" }, 0.35);
      });
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    var y = document.getElementById("y");
    if (y) y.textContent = new Date().getFullYear();
    setupNav();
    mount();
    document.body.classList.add("loaded"); // triggers hero entrance
    setupReveal();
    setupCounters();
    loadGitHub();
    setupConfMotion();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

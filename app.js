/* =======================================================
   srikarvardhan.me — runtime
   - re-renders data blocks from data.js + render.js
   - live GitHub star counts
   - mobile nav
   - trip photos reveal on scroll (GSAP ScrollTrigger, home only)
   ======================================================= */
(function () {
  "use strict";
  var S = window.SITE || {};
  var R = window.RENDER;
  var GH = S.githubUser;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function mount() {
    if (!R) return;
    document.querySelectorAll("[data-render]").forEach(function (host) {
      var html = R.renderKey(host.getAttribute("data-render"), S, GH);
      if (html) host.innerHTML = html;
    });
  }

  function loadGitHub() {
    if (!GH) return;
    fetch("https://api.github.com/users/" + GH + "/repos?per_page=100&sort=pushed")
      .then(function (res) { if (!res.ok) throw new Error("gh " + res.status); return res.json(); })
      .then(function (repos) {
        if (!Array.isArray(repos)) return;
        var byName = {}, total = 0;
        repos.forEach(function (r) { byName[r.name.toLowerCase()] = r.stargazers_count; total += r.stargazers_count || 0; });
        document.querySelectorAll("[data-star-repo]").forEach(function (el) {
          var n = byName[el.getAttribute("data-star-repo").toLowerCase()];
          if (n > 0) { el.textContent = n + (n === 1 ? " star" : " stars"); el.hidden = false; }
        });
        if (total > 0) document.querySelectorAll("[data-live-stars]").forEach(function (el) { el.textContent = total; });
      })
      .catch(function () { /* offline or rate-limited: keep the baseline numbers */ });
  }

  function setupNav() {
    var nav = document.querySelector(".site-nav");
    if (!nav) return;
    var toggle = nav.querySelector(".nav-toggle");
    function close() { nav.classList.remove("open"); if (toggle) toggle.setAttribute("aria-expanded", "false"); }
    if (toggle) toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll(".nav-links a").forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  /* Trip photos rise into place once, as they scroll in. */
  function tripPhotos() {
    var g = window.gsap, ST = window.ScrollTrigger;
    var frames = document.querySelectorAll(".trip-photos .photo-frame");
    if (!g || !ST || reduce || !frames.length) return;
    g.registerPlugin(ST);
    frames.forEach(function (f, i) {
      g.from(f, {
        clipPath: "inset(100% 0 0 0)", duration: 1.2, ease: "expo.out", delay: i * 0.12,
        scrollTrigger: { trigger: f, start: "top 85%", once: true }
      });
      g.from(f.querySelector("img"), {
        scale: 1.15, duration: 1.6, ease: "expo.out", delay: i * 0.12,
        scrollTrigger: { trigger: f, start: "top 85%", once: true }
      });
    });
  }

  function boot() {
    var y = document.getElementById("y");
    if (y) y.textContent = new Date().getFullYear();
    setupNav();
    mount();
    tripPhotos();
    loadGitHub();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

/* =======================================================
   srikarvardhan.me — runtime
   - re-renders data blocks from data.js + render.js
   - live GitHub star counts
   - mobile nav
   - the one motion moment: headlines load wide and compress
     (GSAP when present; a CSS transition is the fallback)
   ======================================================= */
(function () {
  "use strict";
  var S = window.SITE || {};
  var R = window.RENDER;
  var GH = S.githubUser;
  var root = document.documentElement;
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

  /* The compress moment. html.pre-anim (set in <head>) holds every
     [data-compress] headline at full width until this runs. */
  function compress() {
    var g = window.gsap;
    var heads = document.querySelectorAll("[data-compress]");
    if (!g || reduce) { root.classList.remove("pre-anim"); return; }
    heads.forEach(function (h) { h.style.transition = "none"; });
    root.classList.remove("pre-anim");

    var tl = g.timeline({ defaults: { ease: "expo.out" } });
    tl.fromTo(heads, { "--wdth": 150 }, { "--wdth": function (i, el) { return parseFloat(getComputedStyle(el).getPropertyValue("--wdth-final")) || 62; }, duration: 1.6, delay: 0.25 });

    var note = document.querySelector(".hero-note");
    if (note) tl.from(note, { autoAlpha: 0, x: -14, duration: 0.8 }, "-=0.9");

    var photo = document.querySelector(".hero-photo");
    if (photo) {
      tl.from(photo, { clipPath: "inset(0 0 0 100%)", duration: 1.3 }, 0.95)
        .from(photo.querySelector("img"), { scale: 1.18, duration: 1.8 }, 0.95)
        .from(".hero-portrait", { autoAlpha: 0, y: 24, duration: 0.9 }, 1.5);
    }
    tl.eventCallback("onComplete", function () { heads.forEach(function (h) { h.style.transition = ""; g.set(h, { clearProps: "--wdth" }); }); });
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
    compress();
    tripPhotos();
    loadGitHub();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

/* Holiday layer: slow snowfall, corner tree + gifts, santa hat, nav lights
   and the floating hide/show switch. All festive styling is gated on the
   "xmas" class on <html>; this script only toggles that class and runs the
   animations. The hide choice persists in localStorage. */
(function () {
  "use strict";
  const KEY = "xmas-hidden";
  const root = document.documentElement;
  let btn = null;
  let canvas = null;
  let ctx = null;
  let flakes = [];
  let raf = 0;
  let running = false;

  // Festive window: 10 December up to and including 10 January, every year.
  function inSeason() {
    const now = new Date();
    const month = now.getMonth(); // 0 = January, 11 = December
    const day = now.getDate();
    if (month === 11) return day >= 10;
    if (month === 0) return day <= 10;
    return false;
  }

  function isHidden() {
    try {
      return localStorage.getItem(KEY) === "1";
    } catch {
      return false;
    }
  }

  function prefersReduced() {
    return typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function apply() {
    const off = !inSeason() || isHidden();
    root.classList.toggle("xmas", !off);
    if (btn) {
      btn.textContent = off ? "Show x-mas styling" : "Hide x-mas styling";
      btn.setAttribute("aria-pressed", off ? "true" : "false");
    }
    if (off) {
      stopSnow();
    } else {
      startSnow();
    }
  }

  function makeFlakes() {
    const count = Math.min(
      120,
      Math.max(40, Math.round(window.innerWidth / 12)),
    );
    flakes = [];
    for (let i = 0; i < count; i++) {
      flakes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 0.8 + Math.random() * 2.2,
        speed: 0.25 + Math.random() * 0.65,
        drift: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.55,
      });
    }
  }

  function resize() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    makeFlakes();
  }

  function tick() {
    if (!running || !ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.y += f.speed;
      f.drift += 0.01;
      f.x += Math.sin(f.drift) * 0.4;
      if (f.y > canvas.height + 4) {
        f.y = -4;
        f.x = Math.random() * canvas.width;
      }
      if (f.x > canvas.width + 4) f.x = -4;
      else if (f.x < -4) f.x = canvas.width + 4;
      ctx.globalAlpha = f.alpha;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(tick);
  }

  function startSnow() {
    if (running || prefersReduced() || !canvas || !ctx) return;
    running = true;
    raf = requestAnimationFrame(tick);
  }

  function stopSnow() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  function makeDecor() {
    const decor = document.createElement("div");
    decor.className = "xmas-decor";
    const tree = document.createElement("div");
    tree.className = "xmas-tree";
    ["l3", "l2", "l1", "trunk", "star"].forEach(function (cls) {
      const layer = document.createElement("i");
      layer.className = cls;
      tree.appendChild(layer);
    });
    const bulbColors = ["#ff5252", "#ffd740", "#69f0ae", "#40c4ff"];
    for (let i = 0; i < 8; i++) {
      const bulb = document.createElement("i");
      bulb.className = "bulb";
      bulb.style.left = 18 + Math.random() * 64 + "%";
      bulb.style.bottom = 16 + Math.random() * 82 + "%";
      bulb.style.background = bulbColors[i % bulbColors.length];
      bulb.style.animationDelay = (Math.random() * 1.4).toFixed(2) + "s";
      tree.appendChild(bulb);
    }
    decor.appendChild(tree);
    ["g1", "g2"].forEach(function (cls) {
      const gift = document.createElement("div");
      gift.className = "xmas-gift " + cls;
      decor.appendChild(gift);
    });
    return decor;
  }

  function init() {
    if (!inSeason()) return; // outside Dec 10 - Jan 10: no styling, no button
    canvas = document.createElement("canvas");
    canvas.className = "xmas-snow";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    ctx = canvas.getContext("2d");
    resize();
    window.addEventListener("resize", resize);

    document.body.appendChild(makeDecor());

    btn = document.createElement("button");
    btn.type = "button";
    btn.className = "xmas-toggle";
    btn.addEventListener("click", function () {
      const off = !isHidden();
      try {
        localStorage.setItem(KEY, off ? "1" : "0");
      } catch { /* private mode: session-only toggle */ }
      apply();
    });
    document.body.appendChild(btn);

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stopSnow();
      } else if (!isHidden()) {
        startSnow();
      }
    });

    apply();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

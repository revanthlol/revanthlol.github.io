/*!
 * Revanth Roshan — Smooth Scroll (Jitter-Free Hybrid)
 * - Lets high-frequency trackpad gestures run natively on the GPU compositor (0 lag, 0 jitter)
 * - Smoothly eases stepped mouse-wheel notches with integer-rounded scrollTo (no float stutter)
 * - Keeps window.scrollY live every frame for EdgeRulers & SelectedWorkScroll
 * - Provides 64px top-offset smooth scrolling for #anchor links
 */
(function () {
  "use strict";
  if (window.__revSmoothScroll) return;

  var mqReduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  var isReduced = function () { return !!(mqReduce && mqReduce.matches); };

  var OFFSET = 64;     // Top clearance for sticky elements & #anchor jumps (px)
  var DAMPING = 11;    // Balanced, fluid ease without sluggish lag
  var WHEEL_MULT = 1;

  var currentY = window.scrollY || 0;
  var targetY = currentY;
  var lastIntY = Math.round(currentY);
  var prevIntY = lastIntY;
  var rafId = 0;
  var lastTime = 0;

  var maxScroll = function () {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  };
  var clamp = function (y) {
    var m = maxScroll();
    return y < 0 ? 0 : y > m ? m : y;
  };

  var syncNow = function () {
    var sy = window.scrollY || 0;
    currentY = sy;
    targetY = sy;
    lastIntY = Math.round(sy);
    prevIntY = lastIntY;
  };

  var stop = function () {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastTime = 0;
    syncNow();
  };

  var writeY = function (y) {
    var rounded = Math.round(y);
    if (rounded === lastIntY) return;
    prevIntY = lastIntY;
    lastIntY = rounded;
    window.scrollTo({ top: rounded, left: window.scrollX, behavior: "instant" });
  };

  var step = function (now) {
    rafId = 0;
    if (isReduced()) {
      writeY(targetY);
      syncNow();
      return;
    }

    var dt = lastTime ? Math.min(0.034, Math.max(0.001, (now - lastTime) / 1000)) : 1 / 60;
    lastTime = now;

    targetY = clamp(targetY);
    var diff = targetY - currentY;
    if (Math.abs(diff) < 0.75) {
      currentY = targetY;
      writeY(currentY);
      lastTime = 0;
      return;
    }

    var alpha = 1 - Math.exp(-dt * DAMPING);
    currentY += diff * alpha;
    writeY(currentY);

    rafId = requestAnimationFrame(step);
  };

  var start = function () {
    if (!rafId) {
      lastTime = 0;
      rafId = requestAnimationFrame(step);
    }
  };

  var scrollToY = function (y, useOffset) {
    var dest = clamp(useOffset ? y - OFFSET : y);
    if (isReduced()) {
      writeY(dest);
      syncNow();
      return;
    }
    if (!rafId) syncNow();
    targetY = dest;
    start();
  };

  var hasScrollableAncestor = function (el, deltaY) {
    var node = el;
    while (node && node !== document.body && node !== document.documentElement) {
      if (node.nodeType === 1) {
        var cs = window.getComputedStyle(node);
        var oy = cs.overflowY;
        if ((oy === "auto" || oy === "scroll" || oy === "overlay") && node.scrollHeight > node.clientHeight + 1) {
          var atTop = node.scrollTop <= 0;
          var atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
          if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return true;
        }
      }
      node = node.parentElement;
    }
    return false;
  };

  window.addEventListener("wheel", function (ev) {
    if (isReduced() || ev.defaultPrevented || ev.ctrlKey || ev.metaKey) return;
    if (Math.abs(ev.deltaX) > Math.abs(ev.deltaY)) return;

    // Trackpad continuous micro-scrolls stay on the browser's 60/120Hz compositor thread (zero jitter!)
    if (ev.deltaMode === 0 && Math.abs(ev.deltaY) < 40) {
      if (rafId) stop();
      return;
    }

    var dy = ev.deltaY;
    if (ev.deltaMode === 1) dy *= 16;
    else if (ev.deltaMode === 2) dy *= window.innerHeight * 0.85;
    dy *= WHEEL_MULT;
    if (dy === 0) return;
    if (hasScrollableAncestor(ev.target, dy)) return;

    var m = maxScroll();
    if (m <= 0) return;

    if (!rafId) syncNow();

    if ((targetY <= 0 && dy < 0 && currentY <= 0.5) || (targetY >= m && dy > 0 && currentY >= m - 0.5)) {
      return;
    }

    ev.preventDefault();
    targetY = clamp(targetY + dy);
    start();
  }, { passive: false });

  window.addEventListener("scroll", function () {
    var sy = window.scrollY || 0;
    if (!rafId) {
      currentY = sy;
      targetY = sy;
      lastIntY = Math.round(sy);
      prevIntY = lastIntY;
      return;
    }
    if (Math.abs(sy - lastIntY) > 4 && Math.abs(sy - prevIntY) > 4) {
      stop();
    }
  }, { passive: true });

  window.addEventListener("touchstart", function () {
    if (rafId) stop();
  }, { passive: true });

  var NAV_KEYS = { ArrowUp: 1, ArrowDown: 1, PageUp: 1, PageDown: 1, Home: 1, End: 1, " ": 1 };
  window.addEventListener("keydown", function (ev) {
    if (!NAV_KEYS[ev.key] || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    var t = ev.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
    if (rafId) stop();
  }, { passive: true });

  window.addEventListener("resize", function () {
    targetY = clamp(targetY);
    if (!rafId) syncNow();
  }, { passive: true });

  document.addEventListener("click", function (ev) {
    if (ev.defaultPrevented || ev.button !== 0 || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var href = a.getAttribute("href");
    if (!href || href === "#" || href.length < 2) return;
    var id = decodeURIComponent(href.slice(1));
    var el = document.getElementById(id) || document.querySelector('[name="' + (window.CSS && CSS.escape ? CSS.escape(id) : id) + '"]');
    if (!el) return;
    ev.preventDefault();
    var rect = el.getBoundingClientRect();
    var dest = rect.top + (window.scrollY || 0);
    if (history.pushState) history.pushState(null, "", "#" + id);
    scrollToY(dest, true);
  });

  window.__revSmoothScroll = {
    offset: OFFSET,
    damping: DAMPING,
    scrollTo: scrollToY,
    stop: stop,
    sync: syncNow,
    get state() {
      return { currentY: currentY, targetY: targetY, running: !!rafId, maxScroll: maxScroll() };
    }
  };
})();

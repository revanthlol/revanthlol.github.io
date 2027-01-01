/*!
 * Revanth Roshan — Smooth Scroll (Damped Offset Momentum)
 * Keeps window.scrollY live every frame so Framer Motion EdgeRulers,
 * sticky profile card, and SelectedWorkScroll stay 100% synced.
 */
(function () {
  "use strict";
  if (window.__revSmoothScroll) return;

  var mqReduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  var isReduced = function () { return !!(mqReduce && mqReduce.matches); };

  var OFFSET = 64;     // Top clearance for sticky elements & #anchor jumps (px)
  var DAMPING = 13.5;  // Snappy, silky damped momentum (higher = more responsive)
  var WHEEL_MULT = 1;  // 1:1 travel distance per wheel delta

  var currentY = window.scrollY || 0;
  var targetY = currentY;
  var lastWrittenY = currentY;
  var prevWrittenY = currentY;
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
    lastWrittenY = sy;
    prevWrittenY = sy;
  };

  var stop = function () {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastTime = 0;
    syncNow();
  };

  var step = function (now) {
    rafId = 0;
    if (isReduced()) {
      window.scrollTo({ top: targetY, left: window.scrollX, behavior: "instant" });
      syncNow();
      return;
    }

    var dt = lastTime ? Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000)) : 1 / 60;
    lastTime = now;

    // Re-clamp in case page height changed (lazy images, hydration, accordions)
    targetY = clamp(targetY);

    var diff = targetY - currentY;
    if (Math.abs(diff) < 0.6) {
      currentY = targetY;
      prevWrittenY = lastWrittenY;
      lastWrittenY = currentY;
      window.scrollTo({ top: currentY, left: window.scrollX, behavior: "instant" });
      lastTime = 0;
      return;
    }

    var alpha = 1 - Math.exp(-dt * DAMPING);
    currentY += diff * alpha;
    prevWrittenY = lastWrittenY;
    lastWrittenY = currentY;
    window.scrollTo({ top: currentY, left: window.scrollX, behavior: "instant" });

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
      window.scrollTo({ top: dest, left: window.scrollX, behavior: "instant" });
      syncNow();
      return;
    }
    if (!rafId) syncNow();
    targetY = dest;
    start();
  };

  // Allow nested scrollable panels (overflow-y: auto|scroll) to scroll natively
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

  var normalizeDelta = function (ev) {
    var dy = ev.deltaY;
    if (ev.deltaMode === 1) dy *= 16;
    else if (ev.deltaMode === 2) dy *= window.innerHeight * 0.85;
    return dy * WHEEL_MULT;
  };

  window.addEventListener("wheel", function (ev) {
    if (isReduced() || ev.defaultPrevented || ev.ctrlKey || ev.metaKey) return;
    if (Math.abs(ev.deltaX) > Math.abs(ev.deltaY)) return;
    var dy = normalizeDelta(ev);
    if (dy === 0) return;
    if (hasScrollableAncestor(ev.target, dy)) return;

    var m = maxScroll();
    if (m <= 0) return;

    // Resync baseline if page was moved natively while idle
    if (!rafId) {
      syncNow();
    }

    // Do not prevent default if already firmly at boundary and pushing past it
    if ((targetY <= 0 && dy < 0 && currentY <= 0.5) || (targetY >= m && dy > 0 && currentY >= m - 0.5)) {
      return;
    }

    ev.preventDefault();
    targetY = clamp(targetY + dy);
    start();
  }, { passive: false });

  // External scroll sync (scrollbar drag, find-in-page, keyboard, history)
  window.addEventListener("scroll", function () {
    var sy = window.scrollY || 0;
    if (!rafId) {
      currentY = sy;
      targetY = sy;
      lastWrittenY = sy;
      prevWrittenY = sy;
      return;
    }
    // If scrollY diverges significantly from what our loop wrote, the user/browser took over
    if (Math.abs(sy - lastWrittenY) > 4 && Math.abs(sy - prevWrittenY) > 4) {
      stop();
    }
  }, { passive: true });

  // Yield instantly to touch scrolling
  window.addEventListener("touchstart", function () {
    if (rafId) stop();
  }, { passive: true });

  // Yield cleanly to keyboard navigation keys outside form inputs
  var NAV_KEYS = { ArrowUp: 1, ArrowDown: 1, PageUp: 1, PageDown: 1, Home: 1, End: 1, " ": 1 };
  window.addEventListener("keydown", function (ev) {
    if (!NAV_KEYS[ev.key] || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    var t = ev.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
    if (rafId) stop();
  }, { passive: true });

  // Keep target inside bounds on resize
  window.addEventListener("resize", function () {
    targetY = clamp(targetY);
    if (!rafId) syncNow();
  }, { passive: true });

  // Smooth anchor navigation with top offset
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

  // If loaded with a hash, settle smoothly to it with offset after initial paint
  if (window.location.hash && window.location.hash.length > 1) {
    window.addEventListener("load", function () {
      var id = decodeURIComponent(window.location.hash.slice(1));
      var el = document.getElementById(id);
      if (el) {
        setTimeout(function () {
          var rect = el.getBoundingClientRect();
          scrollToY(rect.top + (window.scrollY || 0), true);
        }, 120);
      }
    }, { once: true });
  }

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

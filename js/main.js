/* 羽毛球进阶之路 - 交互脚本 */
(function () {
  "use strict";

  // 1. 导航滚动高亮 (scrollspy)
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  function onScroll() {
    var pos = window.scrollY + 90;
    var current = sections[0] && sections[0].id;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= pos) current = sections[i].id;
    }
    links.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + current);
    });

    var top = document.getElementById("toTop");
    if (top) top.classList.toggle("show", window.scrollY > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 2. 返回顶部
  var toTop = document.getElementById("toTop");
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 3. 视频懒加载 + 入场动画
  var lazyVideos = Array.prototype.slice.call(document.querySelectorAll("iframe[data-src]"));
  var fadeEls = Array.prototype.slice.call(document.querySelectorAll(".fade-in"));

  function reveal(entries, observer) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      if (el.tagName === "IFRAME" && el.dataset.src) {
        el.src = el.dataset.src;
        el.removeAttribute("data-src");
      } else {
        el.classList.add("visible");
      }
      observer.unobserve(el);
    });
  }
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(reveal, { rootMargin: "120px" });
    lazyVideos.concat(fadeEls).forEach(function (el) { obs.observe(el); });
  } else {
    lazyVideos.forEach(function (el) { el.src = el.dataset.src; });
    fadeEls.forEach(function (el) { el.classList.add("visible"); });
  }
})();

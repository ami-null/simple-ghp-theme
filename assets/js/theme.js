---
---
(function () {
  "use strict";

  // --- Light / dark toggle ---
  var toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme");
      var next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  // --- Mobile nav toggle ---
  var navToggle = document.getElementById("nav-toggle");
  var navLinks = document.getElementById("nav-links");
  if (navToggle && navLinks) {
    var setNav = function (open) {
      navLinks.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    };

    navToggle.addEventListener("click", function () {
      setNav(!navLinks.classList.contains("is-open"));
    });

    // Close on any click outside the menu and its button (this includes the theme toggle).
    document.addEventListener("click", function (e) {
      if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) setNav(false);
    });

    // Close after picking a link (matters for same-page #anchors, which don't reload).
    navLinks.addEventListener("click", function (e) {
      if (e.target.closest("a")) setNav(false);
    });

    // Close on Escape.
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNav(false);
    });
  }

  // --- Full-width tables: scroll inside a box when too wide for the screen ---
  document.querySelectorAll("table.table-full, .table-full > table").forEach(function (table) {
    var box = document.createElement("div");
    box.className = "table-scroll";
    table.parentNode.insertBefore(box, table);
    box.appendChild(table);
  });
{%- if site.toc.enabled %}

  // --- Table of contents: auto-extract from headings ---
  var tocNav = document.getElementById("toc-nav");
  if (tocNav) {
    var content = document.querySelector(".page-content");
    var headings = content ? content.querySelectorAll("h2, h3") : [];

    if (headings.length === 0) {
      var container = tocNav.closest(".toc");
      if (container) container.style.display = "none";
    } else {
      var list = document.createElement("ul");
      list.className = "toc__list";

      var usedIds = {};
      headings.forEach(function (heading) {
        if (!heading.id) {
          var slug = heading.textContent
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");
          if (usedIds[slug]) {
            usedIds[slug] += 1;
            slug = slug + "-" + usedIds[slug];
          } else {
            usedIds[slug] = 1;
          }
          heading.id = slug;
        }

        var item = document.createElement("li");
        item.className = "toc__item toc__item--" + heading.tagName.toLowerCase();

        var link = document.createElement("a");
        link.href = "#" + heading.id;
        link.textContent = heading.textContent;
        item.appendChild(link);
        list.appendChild(item);
      });

      tocNav.appendChild(list);

      // Highlight the current section: the last heading at or above a line just
      // below the header, or the last heading once the page is fully scrolled.
      var links = tocNav.querySelectorAll("a");
      var activeIndex = -1;
      var ticking = false;

      var updateActive = function () {
        ticking = false;
        var root = document.documentElement;
        var line = (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0) + 8;
        var index = -1;
        headings.forEach(function (h, i) {
          if (h.getBoundingClientRect().top <= line) index = i;
        });
        if (window.pageYOffset > 0 && window.pageYOffset + window.innerHeight >= root.scrollHeight - 2) {
          index = headings.length - 1;
        }
        if (index === activeIndex) return;
        if (activeIndex >= 0) links[activeIndex].classList.remove("is-active");
        if (index >= 0) links[index].classList.add("is-active");
        activeIndex = index;
      };

      var requestUpdate = function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(updateActive);
      };

      window.addEventListener("scroll", requestUpdate, { passive: true });
      window.addEventListener("resize", requestUpdate);
      window.addEventListener("load", requestUpdate);
      requestUpdate();
    }
  }
{%- endif %}
{%- if site.heading_links %}
{% include js/heading-links.js %}
{%- endif %}
{%- assign code = site.syntax_highlighting %}
{%- unless code.enabled == false %}{% if code.line_numbers or code.copy_button %}
{% include js/code-blocks.js %}
{%- endif %}{% endunless %}
})();

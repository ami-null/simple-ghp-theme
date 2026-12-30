

  // --- Section links: a # beside each heading that has an id ---
  // Runs after the contents list, which gives an id to headings without one.
  document.querySelectorAll(".page-content").forEach(function (page) {
    page.querySelectorAll("h2[id], h3[id], h4[id], h5[id], h6[id]").forEach(function (heading) {
      var link = document.createElement("a");
      link.className = "heading-link";
      link.href = "#" + heading.id;
      link.setAttribute("aria-label", "Link to this section");
      heading.appendChild(link);
    });
  });

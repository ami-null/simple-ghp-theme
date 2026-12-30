{%- assign code = site.syntax_highlighting %}

  // --- Code blocks: line numbers and copy button ---
  document.querySelectorAll(".page-content pre > code").forEach(function (code) {
    var pre = code.parentNode;
    // Set when Jekyll already numbered the block (`linenos`): the code without the numbers.
    var numbered = code.querySelector("td.code, td.rouge-code");
{%- if code.line_numbers %}

    if (!numbered) {
      var holder = pre.closest("[data-start]");
      var start = holder ? parseInt(holder.getAttribute("data-start"), 10) : 1;
      if (isNaN(start)) start = 1;
      var count = code.textContent.replace(/\n$/, "").split("\n").length;
      var lines = document.createDocumentFragment();

      for (var i = 0; i < count; i++) {
        // Move everything up to the next line break into its own span.
        // extractContents splits highlighted parts that cover several lines.
        var range = document.createRange();
        range.selectNodeContents(code);
        var texts = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
        while (texts.nextNode()) {
          var end = texts.currentNode.data.indexOf("\n");
          if (end >= 0) {
            range.setEnd(texts.currentNode, end + 1);
            break;
          }
        }
        var line = document.createElement("span");
        line.className = "code-line";
        line.appendChild(range.extractContents());
        lines.appendChild(line);
      }

      code.textContent = "";
      code.appendChild(lines);
      code.style.counterReset = "code-line " + (start - 1);
      code.style.setProperty("--code-digits",
        Math.max(String(start).length, String(start + count - 1).length) + "ch");
    }
{%- endif %}
{%- if code.copy_button %}

    // Browsers only allow copying on https and localhost.
    if (navigator.clipboard) {
      var block = document.createElement("div");
      block.className = "code-block";
      pre.parentNode.insertBefore(block, pre);
      block.appendChild(pre);

      var button = document.createElement("button");
      button.type = "button";
      button.className = "code-copy";
      button.textContent = "Copy";
      button.addEventListener("click", function () {
        var show = function (label) {
          button.textContent = label;
          setTimeout(function () { button.textContent = "Copy"; }, 2000);
        };
        navigator.clipboard.writeText((numbered || code).textContent.replace(/\n$/, "")).then(
          function () { show("Copied"); },
          function () { show("Copy failed"); }
        );
      });
      block.appendChild(button);
    }
{%- endif %}
  });

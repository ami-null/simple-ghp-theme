# course-theme

This repo is AI generated, use with caution.

A minimal Jekyll theme for course/lecture-note sites on GitHub Pages. No JS beyond a small vanilla script for the dark/light toggle, the mobile menu, and table-of-contents extraction (and section links, code block line numbers and copy buttons, if you turn those on) — plus an optional math-rendering library you can turn on or off.

## Usage

In the site that should use this theme, add to `_config.yml`:

```yaml
remote_theme: ami-null/simple-ghp-theme
plugins:
  - jekyll-remote-theme
```

This works with GitHub Pages' classic build — no custom Ruby plugins are used, so nothing needs an Actions workflow. Pin to a specific commit once the theme is stable (`remote_theme: ami-null/simple-ghp-theme@<commit-sha>`) so a later change to the theme can't unexpectedly break a site using it.

Pages need `layout: page` (or `layout: home` for the site root) in front matter, or rely on GitHub Pages' auto-assigned default layout for files without one.

Add `description:` to a page's front matter to give it its own search/preview description; otherwise the site-wide one is used.

## Config options

All of these go inside your site's `_config.yml`, *not the theme's*.

```yaml
title: Website title
show_title: true        # false hides the site title in the topbar (link still there if you want, but default is to hide with the title)
description: "A short description of the course."
show_description: true  # false hides the description line even if `description` is set
theme_toggle: true       # false removes the light/dark toggle entirely

header:
  sticky: true              # false = scrolls away with the page instead of staying pinned in view
  layout: inside            # inside | outside | full; where the title and nav_links sit on larger screens
                              # inside: title at the content's left edge, links and theme toggle at its right edge
                              # outside: title just left of the content column, links and theme toggle just right of it
                              # full: title at the far left of the screen, links and theme toggle at the far right

max_width: 800px            # optional; width of the content column, e.g. 1000px for wide tables; defaults to 800px

favicon: /assets/favicon.ico   # optional; omit for no favicon

font:
  name: "Inter"           # any Google Fonts family name; omit for the browser's default font stack
  weights: [400, 600]      # optional; defaults to [400, 600]

nav_links:                 # arbitrary links in the topbar; omit or leave empty for none
                            # URLs starting with / get your baseurl added automatically (same for footer_links)
  - text: GitHub
    url: https://github.com/you/repo
  - text: Syllabus
    url: /syllabus/
    sticky: true            # optional; keeps this link out of the hamburger menu on small screens

toc:
  enabled: true             # false leaves the contents list out of the built CSS and JS
  position: right           # left | right | top
                              # left/right: floating sidebar beside the content (collapses above content at 1150px and below)
                              # top: full-width block right below the topbar/description

heading_links: false        # true shows a # link beside a heading (h2 to h6) on hover, for linking straight to that section

math:
  enabled: true
  engine: katex              # katex (lighter, faster) | mathjax (heavier, broader LaTeX-macro support)
  single_dollar: true         # false stops $...$ being read as math, so prices like $5 are safe
  macros:                     # optional; same macros are wired into either engine
    "\\bX": "\\mathbf{X}"
    "\\Var": "\\operatorname{Var}"
    "\\norm": "\\lVert #1 \\rVert"   # arguments work too

syntax_highlighting:
  enabled: true               # false leaves everything in this section out of the built CSS and JS
  theme: default              # default | github | solarized | gruvbox | base16.monokai; each has light and dark colors
  wrap: false                 # true wraps long lines instead of scrolling sideways
  line_numbers: false         # true numbers every code block
  copy_button: false          # true adds a copy button to every code block

footer_links:                 # first footer, up to as many columns as you list — designed for three
  - title: Course
    links:
      - text: Syllabus
        url: /syllabus/
  - title: Resources
    links:
      - text: Reference text
        url: https://example.com/

copyright: "&copy; 2026 Your Name. All rights reserved."   # second footer; omit for none
```

## Behavior notes

- **Mobile**: below 700px the topbar keeps the site title and the theme toggle visible, and collapses `nav_links` behind a hamburger button that expands the topbar downward. If `nav_links` is empty, the hamburger never renders.
- **Inline math**: write it as `$$...$$` inside a paragraph, and put display equations on their own lines between `$$` markers with a blank line around them. Jekyll's Markdown processor (kramdown) knows `$$` is math but treats `$...$` as ordinary text, so `$P(A|B)$` can turn into a table and `$\{x\}$` loses its braces. `$...$` still works for simple expressions; set `math.single_dollar: false` to turn it off. Inside `$$...$$`, use `\mid` or `\vert` instead of a bare `|`.
- **Table of contents**: entries are pulled from `h2`/`h3` elements in the page content at load time (a small script in `assets/js/theme.js`), including a scroll-based highlight of the current section. No config needed per page — it just reads what's on the page. With `position: left` or `right`, the TOC sits in a grid gutter column beside the centered content column (`position: sticky`, so it starts wherever it naturally falls below your header/description and then sticks while scrolling) rather than sharing a container with the content, so the content column stays centered the same way with or without a TOC. At 1150px viewport width and below there's no room for that gutter, so it falls back to a static block right below the description — same spot `position: top` always uses.
- **Section links**: with `heading_links: true`, hovering over a heading shows a `#` link. Click it and copy the address from the address bar, or right-click it to copy the link. On touch screens the `#` is always visible.
- **Code blocks**: leaving out `syntax_highlighting` gives the default colors and nothing else. With `enabled: false`, code keeps its box and font but has no colors, and the other options in the section do nothing.
- **Line numbers**: with `line_numbers: true`, each block starts at 1. To start one block elsewhere, put `{: data-start="10"}` on the line right after it:

  ````markdown
  ```python
  x = 1
  ```
  {: data-start="10"}
  ````

  That doesn't work on Jekyll's `highlight` tag. Put the tag inside `<div data-start="10" markdown="1">` instead, with a blank line on each side of it. Numbers are never included when code is copied.
- **Code color sets**: each is a file in `_includes/css/syntax/`. To use your own, copy one into the same folder in your site under a new name, change the colors, and set `theme` to that name. A name with no matching file stops the build with an error. Comments are faint in `solarized`, `gruvbox` and the dark `base16.monokai`, as in the originals. The light `base16.monokai` is darkened to stay readable. Credits and licenses are in `THIRD-PARTY-NOTICES`.
- **Topbar**: a plain full-width bar, sticky by default. `header.sticky: false` makes it scroll away with the page instead of staying pinned.
- **Topbar layout**: `header.layout` sets where the site title (a link to your home page), the links and the theme toggle go. `inside`, the default, and `outside` follow the content column, including `max_width`. `full` uses the full width of the screen and ignores the content's margins. With `inside` and `outside`, once the links need more room, the row grows to the right, up to the edge of the screen, and then to the left. With `outside` on screens without much room beside the content, the title starts at the left edge and the links end at the right. At 700px and below all three look the same, with the links in the hamburger menu and the theme toggle always visible.
- **Sticky links**: at 700px and below, a link with `sticky: true` stays visible in a row just under the site title, or in the title's place with `show_title: false`, instead of going into the hamburger menu. Wider screens look the same with or without it. The row is a single line that scrolls sideways if it's too long, so it suits one to three short links. If every link is sticky, there is no hamburger button.
- **Dark mode**: respects the visitor's OS preference on first visit, remembers an explicit toggle in `localStorage` after that. Colors are deliberately not pure black/white — see `_includes/css/variables.scss` to adjust.
- **Tables**: by default a table sits at the left and is as wide as its text. To change one table, put a class on the line right after it, with no blank line between:

  ```markdown
  | Lecture | Slides |
  |---------|--------|
  | 1       | PDF    |
  {: .table-center}
  ```

  `{: .table-center}` puts the table in the middle, and `{: .table-full}` stretches its columns to the full width of the text. A table too wide for the screen still scrolls sideways.

  GitHub's own view of a file, such as a readme, shows the `{: ...}` line as text. To avoid that, put the table inside a `div` instead, with a blank line on each side of it:

  ```markdown
  <div class="table-center" markdown="1">

  | Lecture | Slides |
  |---------|--------|
  | 1       | PDF    |

  </div>
  ```
- **Printing**: pages always print in light colors, without the topbar, contents list and footer links. Long code lines and wide tables wrap instead of being cut off.
- **Fonts**: with `font.name` set, the theme loads it from Google Fonts and applies it via a CSS variable; without it, `--font-family` falls back to the system font stack, so nothing needs to be re-declared per site.

## Local preview

```
bundle exec jekyll serve
```

uses the demo `_config.yml` and `index.md` in this repo. They're for previewing the theme itself — a consuming site's own `_config.yml` and pages fully replace them.

## Structure

```
_layouts/       default.html (the real implementation), page.html and home.html (thin wrappers)
_includes/      head, header, site-description, footer-links, footer-copyright, math, link-url
_includes/js/   code-blocks (line numbers and copy button) and heading-links, each added to theme.js when turned on
_includes/css/  variables, base, syntax, header, site-description, toc, heading-links, footer, print (included by assets/main.scss, which works with old and new Sass)
assets/         main.scss (compiles to main.css) and js/theme.js
```

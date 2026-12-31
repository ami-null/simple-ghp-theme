# Changelog

Newest first. Times are local (UTC+06:00).

<!-- entries -->

## 2027-01-01 04:25:17 +0600

**Fix local preview on Ruby 3.4 and later**

Added the bigdecimal gem to the Gemfile, so bundle exec jekyll serve works again. Ruby no longer includes it by default since 3.4. This only affects previewing the theme locally, not sites that use it.

## 2027-01-01 04:16:21 +0600

**Add centered and full-width tables**

The class table-center puts one table in the middle of the content, and table-full stretches its columns to the content's full width. Set it on the table itself or on a div around it, as shown in the README. Tables without either class look the same as before, and tables too wide for the screen still scroll sideways.

## 2026-12-31 05:30:30 +0600

**Make inside the default topbar layout**

Sites that don't set header.layout now get inside: the title at the content's left edge, and the links and theme toggle at its right edge. Set layout: full to use the full width of the screen. 700px and below looks the same as before.

## 2026-12-31 05:24:36 +0600

**Align inside layout to both margins**

With header.layout: inside, the links and theme toggle now end at the content's right edge, instead of following right after the title. The title still starts at the left edge. If the links need more room, the row grows past the right edge first, then the left. The other two layouts look the same as before.

## 2026-12-31 05:21:39 +0600

**Settle on three topbar layouts**

header.layout is now full (the default), outside or inside. full puts the title at the far left of the screen and the links and theme toggle at the far right. outside puts the title just left of the content column, and the links and theme toggle just right of it. inside puts all three in a row from the content's left edge. This replaces header.nav_align, which no longer does anything: sites with nav_align: right look the same, and sites with centered links now get full. It also replaces the centered topbar and layout: content from the entries just below. Links that wrap onto a second line now fit inside the topbar. 700px and below looks the same as before.

## 2026-12-31 05:15:54 +0600

**Line up the topbar with the content**

With the default nav_align: center, the site title and the theme toggle now line up with the edges of the text below, instead of sitting at the far edges of the screen. The links are centered between them. If the links need more room, the row widens on both sides. nav_align: right keeps the full-width topbar, and 700px and below looks the same as before.

## 2026-12-31 05:13:52 +0600

**Center topbar links on the page**

With the default nav_align: center, the links were centered in the space between the title and the theme toggle, so they sat to the right of the page's middle. They now line up with the content below. With a long title or many links, they move over only as far as they need to.

## 2026-12-31 05:10:44 +0600

**Add topbar layout beside the content**

header.layout: content puts the site title just left of the content column and the links just right of it, instead of at the far edges of the screen. As links are added, the row grows to the right up to the theme toggle, then to the left above the content. It follows max_width. The default is still the full-width topbar, and 700px and below looks the same either way.

## 2026-12-31 05:04:34 +0600

**Add section links beside headings**

heading_links: true shows a # link beside each heading from h2 to h6, for linking straight to that section. It appears on hover, and is always visible on touch screens. It is off by default, and then adds nothing to the built CSS and JS.

## 2026-12-31 05:03:47 +0600

**Add max_width setting**

max_width sets the width of the content column, for example 1000px to give wide tables more room. The description, contents box and footer follow it. The default is still 800px. With a side contents list, the column still narrows when the screen has no room for both.

## 2026-12-31 05:03:47 +0600

**Fix side contents list placement**

With toc.position: right, the content started below the end of the contents list instead of beside it. Both now start at the same height. At 1150px and below, the contents list box is as wide as the content again instead of shrinking to its text.

## 2026-12-31 05:03:21 +0600

**Leave out unused contents list code**

With toc.enabled: false, or no toc section, the contents list no longer adds anything to the built CSS and JS. Pages look the same as before. Sites with their own copy of _layouts/default.html, assets/main.scss or _includes/css/toc.scss need to update them together, because .page-content moved to _includes/css/base.scss.

## 2026-12-31 05:01:23 +0600

**Fix white scrollbars in dark mode**

Wide tables, code blocks and long equations now get a dark scrollbar in dark mode, through the color-scheme property.

## 2026-12-31 05:00:47 +0600

**Add print styles**

Printed pages now use the light colors even in dark mode, and leave out the topbar, contents list and footer links. Long code lines and wide tables wrap instead of being cut off at the page edge. The styles are in _includes/css/print.scss. Sites with their own copy of assets/main.scss need to include it there.

## 2026-12-31 04:26:27 +0600

**Add sticky topbar links**

A link in nav_links can set sticky: true to stay visible on small screens instead of going into the hamburger menu. It shows just under the site title, or in the title's place when the title is hidden. Wide screens don't change, and neither do sites that don't use it.

## 2026-12-31 04:21:41 +0600

**Simplify topbar link alignment**

Removed the align option for single links, because the site title already gives a home link on the left. header.nav_align stays and accepts center (the default) or right; the left value is gone. This replaces the setup described in the entry below.

## 2026-12-31 04:17:31 +0600

**Add topbar link alignment**

New header.nav_align setting (left, center or right) places the topbar links, and a link in nav_links can set its own align to override it. For one link on the left and the rest on the right, use nav_align: right and add align: left to that link. Sites that set neither keep their centered links. On small screens all links still go into the menu, left ones first. Sites that override _includes/header.html or _includes/css/header.scss need to update both together.

## 2026-12-31 03:49:23 +0600

**Use Jekyll 4.4 for local preview**

The Gemfile now uses Jekyll 4.4 and WEBrick instead of the github-pages gem. This only affects previewing the theme itself, not sites that use it.

## 2026-12-31 03:39:59 +0600

**Add gruvbox and Monokai color sets**

syntax_highlighting.theme also accepts gruvbox and base16.monokai. The new THIRD-PARTY-NOTICES file credits the projects the color sets come from and includes their MIT license.

## 2026-12-31 03:31:17 +0600

**Add syntax highlighting options**

New syntax_highlighting section with enabled, theme (default, github or solarized), wrap, line_numbers and copy_button. enabled: false leaves the highlighting styles out of the built CSS. With line numbers on, `{: data-start="10"}` after a code block sets its first number. Sites that don't add the section look the same as before.

## 2026-12-31 03:19:57 +0600

**Remove the floating header**

The header is now always a plain full-width bar, and the header.floating setting is gone. Sites that still set it can delete the line; it has no effect. header.sticky works as before. The side contents list now sticks 16px higher, matching the plain header.

## 2026-12-31 02:54:45 +0600

**Replace Sass imports with Jekyll includes**

The style files moved from _sass/theme/ to _includes/css/, and assets/main.scss now includes them. This removes the Sass @import warning and still works with GitHub's classic build. Sites that override a file in _sass/theme/ need to move their copy to _includes/css/ and drop the leading underscore.

## 2026-12-31 02:49:13 +0600

**Add syntax colors to code blocks**

Highlighted code now has colors for light and dark mode.

## 2026-12-31 02:49:13 +0600

**Use each page's own meta description**

Pages with a description in their front matter now use it. Other pages still use the site description.

## 2026-12-31 02:49:12 +0600

**Correct the sidebar cutoff in the README**

Both mentions now say 1150px, matching the code.

## 2026-12-31 02:49:12 +0600

**Update KaTeX from 0.16.9 to 0.16.47**

Moves past the version affected by CVE-2024-28243, staying on the 0.16 line.

## 2026-12-31 02:49:11 +0600

**Support macros with arguments in MathJax**

Macros using #1 to #9 now work in MathJax as they already did in KaTeX.

## 2026-12-31 02:49:11 +0600

**Keep content centered on mid-width screens**

The contents list no longer touches the screen edge or pushes the content off center. The content column narrows instead.

## 2026-12-31 02:49:10 +0600

**Fix stale contents highlight**

The highlight now follows scrolling in both directions, and the last section is highlighted at the bottom of the page. Nothing is highlighted above the first heading.

## 2026-12-31 02:49:10 +0600

**Stop long equations widening the page**

Long display equations now scroll on their own, in both KaTeX and MathJax.

## 2026-12-31 02:49:09 +0600

**Document inline math and add math.single_dollar**

The README now recommends $$...$$ for inline math, and the demo page uses it. Setting math.single_dollar: false stops prices like $5 being read as math. The default is unchanged, so existing pages keep working.

## 2026-12-31 02:49:08 +0600

**Keep headings clear of the sticky header**

Following a contents link no longer leaves the heading hidden behind the header. The offset matches the floating, flat and non-sticky header styles.

## 2026-12-31 02:49:08 +0600

**Fix mobile menu when the header is not sticky**

With header.sticky: false, the menu opened below the visible screen. It now opens under the header.

## 2026-12-31 02:49:07 +0600

**Fix nav and footer links on project sites**

Links starting with / now get the site's baseurl. Full URLs, #anchors and paths that already include the baseurl are unchanged.

# Changelog

Newest first. Times are local (UTC+06:00).

<!-- entries -->

## 2026-12-31 02:49:08 +0600

**Keep headings clear of the sticky header**

Following a contents link no longer leaves the heading hidden behind the header. The offset matches the floating, flat and non-sticky header styles.

## 2026-12-31 02:49:08 +0600

**Fix mobile menu when the header is not sticky**

With header.sticky: false, the menu opened below the visible screen. It now opens under the header.

## 2026-12-31 02:49:07 +0600

**Fix nav and footer links on project sites**

Links starting with / now get the site's baseurl. Full URLs, #anchors and paths that already include the baseurl are unchanged.

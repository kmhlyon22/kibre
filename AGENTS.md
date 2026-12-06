# Architecture rules
- Use one shared project-card component on Home and Projects so presentation and project actions remain consistent.
- Keep page-specific banner styling separate from shared hero styling to avoid changing other pages unintentionally.
- Keep public search metadata and sitemap paths in one shared registry; route-level Helmet tags use self-referencing canonicals so pages retain their own search identity.
- Generate the sitemap before dev and production builds from the public path registry; omit lastmod unless a trustworthy page-specific modification date exists.
- Use a shared service-detail page with service-specific content and portfolio examples so search landing pages remain useful and visually consistent.
- Keep verified sitewide business schema in the static head and page/service schema in the shared head component; omit unverified business facts and self-serving review ratings.
- Keep United Tech's own products in the shared ventures data file; it drives the ventures section, footer, venture pages, service-page spotlights and project-card credits, so parent–venture links stay identical everywhere. Venture links are plain followable anchors (no nofollow, no redirect parameters).
- Venture pages are routes generated from the ventures data file and must be listed in the public path registry so they get a canonical and a sitemap entry.
- Keep service FAQ content in one shared data source for the visible accordion and route-level FAQPage schema so questions and answers cannot drift; emit no FAQ schema for pages without FAQs.

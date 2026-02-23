Project structure proposal for LightCrm frontend

Overview
--------
This document describes a clean, component-based project structure for the frontend. The design emphasizes:
- Semantic HTML5 and CSS (avoid heavy JavaScript).
- Small, single-responsibility files: each UI component (app bar, sidebar, footer, page) has its own HTML fragment, CSS file, and optional tiny JavaScript only when needed.
- Server-side rendering / template includes are recommended for production; the small loader JS here is only to demonstrate fragments during static development.

Top-level layout (frontend-only)
--------------------------------
light-crm-frontend/
  proposed/                      # Example scaffold (static) — use as a reference or starter
    index.html                    # Shell for the manager dashboard; demonstrates including component fragments
    js/
      main.js                     # Minimal helper to fetch and inject HTML fragments (only ~20 lines)
    css/
      variables.css               # Project CSS variables (colors, spacing, fonts)
      layout.css                  # Global layout rules (grid, spacing, utility classes)
      components/
        appbar.css                # Styles specific to the top app bar
        sidebar.css               # Styles specific to the left side menu
        footer.css                # Styles specific to the footer
    components/
      appbar.html                 # App Bar fragment (header) — only markup
      sidebar.html                # Sidebar fragment (nav) — only markup
      footer.html                 # Footer fragment — only markup

File-by-file explanation (what goes in each file and why)
---------------------------------------------------------
- `index.html`
  - Purpose: the dashboard shell (manager page) that composes UI from small fragments.
  - Contains: the main HTML5 layout (<header>, <aside>, <main>, <footer>) with placeholders for fragments.
  - Why: Keeps the page semantic and easy to integrate with server-side includes or template engines (e.g., JSP/Thymeleaf for Java). Minimal JS here only loads fragments in static preview mode.

- `js/main.js`
  - Purpose: tiny helper to fetch and inject HTML fragments into placeholders during static development.
  - Contains: a small, unobtrusive fetch-based include function. Use server-side includes or template engine in production; remove this file then.
  - Why: The team prefers minimal JS — this file is intentionally tiny and only used for local static previews.

- `css/variables.css`
  - Purpose: central place for CSS custom properties (colors, spacings, breakpoints, font stacks).
  - Contains: :root variables that other CSS files import/use.
  - Why: Single source of truth for look-and-feel; easier to theme later.

- `css/layout.css`
  - Purpose: global layout rules and utilities (grid container, responsive helpers).
  - Contains: CSS that defines the dashboard layout (left sidebar + content area), headings, body defaults.
  - Why: Keep layout logic out of components so components stay focused on their own styles.

- `css/components/*.css` (e.g. `sidebar.css`, `appbar.css`, `footer.css`)
  - Purpose: component-scoped styles only.
  - Contains: classes used by the corresponding HTML fragments.
  - Why: Easier to find and update component styles; supports later migration to CSS Modules / Shadow DOM if desired.

- `components/*.html` (fragments)
  - Purpose: markup-only fragments for app bar, sidebar, footer, etc.
  - Contains: semantic markup (no <html>/<head>), only the component's HTML.
  - Why: Keeps markup reusable for server-side includes (SSI), template engines (Thymeleaf/JSP), or client-side insertion during dev.

Integration notes (Java backend)
-------------------------------
- In production with a Java backend, replace the tiny client-side include with server-side includes or your templating system (Thymeleaf, JSP, Freemarker).
  - Example: create a `fragments/` folder in your backend resources and include them in templates — this improves performance and SEO.
- Static assets should be served from `/static/` or `/public/` from your Java web server (Spring Boot serves `/static` by default).
- Keep API calls to the backend purely for data (REST endpoints). UI composition should be server-side or static includes.

How to use this scaffold
------------------------
- For a static preview: open `proposed/index.html` in a local browser (the small `js/main.js` will load component fragments).
- For Java integration:
  1. Move `components/*.html` into the server's template/fragments dir.
  2. Move CSS/JS to the server's static assets dir.
  3. Use server-side include syntax (Thymeleaf fragments, JSP include) to assemble pages.

Next steps (recommended)
------------------------
- Create a backend skeleton (Maven/Gradle) with an assets folder to serve the static files.
- Add a `package.json`/build step if you plan to use PostCSS, SCSS, or bundlers later.
- Add accessibility audit and responsive test checklist.

If you'd like, I can:
- Move the scaffold into a separate `frontend/` repo layout and make a minimal Spring Boot backend skeleton that serves the fragments.
- Convert CSS into SCSS and add a simple build pipeline.

---
Created as a non-destructive `proposed/` starter inside the existing `light-crm-frontend` folder. Use it as a reference or drop files into your Java server templates for production.
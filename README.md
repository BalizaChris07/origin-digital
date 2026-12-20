# Origin Digital
**Live Demo:** [View Origin Digital](https://balizachris07.github.io/origin-digital/)

Origin Digital is a six-page website for a fictional digital agency. I built it for the Learning Frontend Phase 2 portfolio to practice responsive layouts, accessible HTML, and browser testing. The projects are fictional website concepts for small businesses, and the imagery illustrates those concepts.

## Pages and features

| Page | What it covers |
| --- | --- |
| [Home](index.html) | Agency introduction, services, process, and selected concepts |
| [About](about.html) | Studio story, purpose, and values |
| [Services](services.html) | Offerings, project process, and what clients could expect |
| [Portfolio](portfolio.html) | Three fictional concepts with links to their project briefs |
| [FAQ](faq.html) | Common questions with native disclosure controls |
| [Contact](contact.html) | Demo form with required fields, browser validation, and submission feedback |

The site uses semantic HTML, mobile-first CSS with custom properties, Flexbox and Grid, and a small vanilla JavaScript file. It is served as static files and has no build step or application dependencies. See the [icon attribution](images/icons/README.md) for SVG sources and licensing.

## Run locally

Use either of these options. Python 3 is optional.

- **VS Code Live Server.** Open the repository folder in VS Code, install the Live Server extension if needed, then right-click `index.html` and choose **Open with Live Server**.
- **Python 3.** If you have Python installed, run the following command from the repository root, then open [localhost:8000](http://127.0.0.1:8000/). Use `python3` in place of `python` if that's the command on your system.

  ```sh
  python -m http.server 8000 --bind 127.0.0.1
  ```

The Contact form is a portfolio demo. It validates input in the browser and displays a status message. There is no backend or email delivery.

## Responsive design, accessibility, and performance

- The mobile-first layout adapts navigation, grids, and image boxes as space changes.
- Keyboard support includes a visible-on-focus skip link, a mobile navigation button that exposes its expanded state, and native FAQ disclosures. Contact inputs have visible labels and communicate which fields are required.
- WebP photos and SVG illustrations keep the asset sizes down. Home preloads its hero background, and selected offscreen images use native lazy loading.

## Testing and limitations

- Tested locally in Chrome and Edge, with independent Playwright Firefox and WebKit checks during development. The final release cleanup received focused Chrome checks for asset loading, links, the Contact demo, and affected layouts from 320px to 1440px.
- Accessibility checks included keyboard navigation, zoom and 320 CSS pixel reflow, contrast inspection, axe-core, and Lighthouse. Safari, manual screen-reader verification, and a full WCAG conformance evaluation remain open.
- Performance measurements used Lighthouse over local HTTP. Production hosting performance, real-user Core Web Vitals, and INP remain unverified.

## Future refinements

- Restore **Weight and Trust** and **Objects with Soul** when their Showcase previews are ready.
- Revisit the About team section with coordinated illustrated portraits and a visible fictional-team disclosure.
- Consider a dedicated Portfolio hero and remeasure Largest Contentful Paint if it changes.

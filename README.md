# Sudheera Senarath | Engineering portfolio

Personalized adaptation of the supplied Iroshan Dissanayake portfolio source. Obtain the original author's permission before public redistribution; the supplied archive has no explicit source-code license. Original author's personal materials are excluded.

## Preview
Open `index.html` or use VS Code Live Server. Light mode is the default on every full page load. The moon button switches to dark mode.

## Edit content
- `index.html`: search for `panel-home`, `panel-about`, `panel-experience`, `panel-skills`, `panel-projects`, `panel-contact` to edit section content. Website copy uses US English.
- `js/settings.js`: public email setting. If changing it, also update the fallback mailto links and email text in the Contact section of `index.html`.
- `assets/images/profile.png`: original portrait.
- `assets/images/projects/`: 15 project photos/illustrations, in supplied order. SARA (5), PID (2), conveyor (2), sorting (4), arm (1), car (1). Filenames use the project prefix and two-digit slide number. The SARA gallery appears on Home and Projects. Replace images with the same filenames or add a new `figure.gallery-slide` to the relevant gallery in `index.html`; slideshow count is calculated automatically. Autoplay advances every five seconds while visible, pauses on hover or focus, and respects reduced motion. Use arrows or Pause/Play to control it.
- `index.html`: the dark capstone system architecture is editable HTML under `architecture-stages`.
- `css/style.css`: colors and layout.

## Publish on GitHub Pages
After permission and content review, create a public repository named YOURUSERNAME.github.io. Upload the contents of this folder, not the ZIP or parent folder. In Settings > Pages choose Deploy from a branch > main > /(root) > Save. Check the live URL https://YOURUSERNAME.github.io/.

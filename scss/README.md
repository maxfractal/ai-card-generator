# Styles

- Edit the sources here: `signal.scss` + `signal/` (site-wide Signal look), `xgen-experience.scss` + `xgen/` (generate overlay), `pages/` (per-page styles). Never edit the compiled files in `../css/` by hand.
- Build with `scripts/build-css.sh` (or `scripts/build-css.sh --watch`); needs Dart Sass (`npm i -g sass`).
- After a change, bump the `?v=` query on the matching `<link>` tags so browsers fetch the new CSS.

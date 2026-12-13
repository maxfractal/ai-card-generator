#!/bin/sh
# Compile scss/ sources to css/. Usage: scripts/build-css.sh [--watch]
# Explicit entry pairs, so legacy files like scss/colors.scss are not emitted.
cd "$(dirname "$0")/.." || exit 1
exec sass --no-source-map --style=expanded "$@" \
  scss/signal.scss:css/signal.css \
  scss/xgen-experience.scss:css/xgen-experience.css \
  scss/pages:css/pages

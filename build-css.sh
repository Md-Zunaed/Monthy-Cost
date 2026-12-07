#!/bin/sh
# Makes ./tailwind.css so the app no longer needs the internet for its styling.
cd "$(dirname "$0")" || exit 1
npm install && npm run build:css && echo "Done: tailwind.css created. Upload/keep it next to the HTML file."

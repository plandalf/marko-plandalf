#!/bin/sh
set -eu
app=.sandbox/school
cp demo/server.mjs "$app/"
cp demo/editor.mjs "$app/src/"
cp demo/update.marko "$app/src/routes/update+page.marko"
cp demo/example.marko "$app/src/routes/+page.marko"
cp demo/shop.ts "$app/src/"
cp demo/layout.marko "$app/src/routes/+layout.marko"
cp demo/page.marko "$app/src/routes/\$slug+page.marko"
cp demo/handler.js "$app/src/routes/\$slug+handler.js"
cd "$app"
npm install ../../dist/marko-plandalf-1.0.0.tgz
npx marko-run build server.mjs

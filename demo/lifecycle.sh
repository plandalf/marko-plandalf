#!/bin/bash
set -eu
app=.sandbox/school
test ! -e .sandbox/server.pid
test ! -e .sandbox/backup.json
if test -e .sandbox/pages.json;then mv .sandbox/{pages,backup}.json;fi
cleanup(){
 ./sandbox.sh stop
 if test -e .sandbox/pages.json;then rm .sandbox/pages.json;fi
 if test -e .sandbox/backup.json;then mv .sandbox/{backup,pages}.json;fi
}
trap cleanup EXIT
(cd "$app"; npm uninstall marko-plandalf)
for step in install reinstall removed restore;do
 echo "$step"
 if test "$step" = removed;then
  (cd "$app"
   rm src/shop.ts src/routes/{+page,update+page}.marko
   sed -i '' '/plandalf-/d' 'src/routes/$slug+page.marko'
   sed -i '' '/import .*handle/d;/await handle/d;/res.setHeader/,/);/d' server.mjs
   node --input-type=module -e 'import {state} from "./src/editor.mjs";console.log("export const state="+JSON.stringify(state))' >src/removed.js
   mv src/removed.js src/editor.mjs
   npm uninstall marko-plandalf
   test ! -d node_modules/marko-plandalf
   npx marko-run build server.mjs)
 else
  bash demo/install.sh
  (cd "$app"; npx mtc; node src/shop.ts)
 fi
 ./sandbox.sh start
 if test "$step" != removed;then node demo/resume.mjs;fi
 node demo/check.mjs "$step"
 ./sandbox.sh stop
 if test -e .sandbox/pages.json;then rm .sandbox/pages.json;fi
done

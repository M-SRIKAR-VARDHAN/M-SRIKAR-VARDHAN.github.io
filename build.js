/* =======================================================
   Prerender step (Node, no dependencies).
   Reads data.js + render.js and injects static HTML into
   every <div data-render="KEY">...<!--/r--></div> in the
   site so the pages are fully crawlable with JS off.
   The runtime (app.js) re-renders the same markup and adds
   live GitHub stars + motion on top.

   Run:  node build.js
   ======================================================= */
"use strict";
var fs = require("fs");
var path = require("path");

// data.js / render.js assign to `window.*`; give them a window in Node.
global.window = global;
require("./data.js");
require("./render.js");
var SITE = global.window.SITE;
var RENDER = global.window.RENDER;
var GH = SITE.githubUser;

var PAGES = ["index.html", "projects.html", "research.html"];
var totalInjections = 0;

PAGES.forEach(function (file) {
  var p = path.join(__dirname, file);
  var html = fs.readFileSync(p, "utf8");
  var count = 0;

  // For each data-render container, replace everything between the
  // opening tag and its <!--/r--> sentinel with freshly rendered HTML.
  html = html.replace(
    /(<[^>]*\bdata-render="([^"]+)"[^>]*>)([\s\S]*?)(<!--\/r-->)/g,
    function (m, open, key, _old, sentinel) {
      var rendered = RENDER.renderKey(key, SITE, GH);
      count++;
      return open + rendered + sentinel;
    }
  );

  fs.writeFileSync(p, html);
  totalInjections += count;
  console.log("  " + file + ": " + count + " block(s) prerendered");
});

console.log("Done. " + totalInjections + " blocks across " + PAGES.length + " pages.");

// Runs after `npm run build`. The static (GitHub Pages) build writes dist/index.html with
// script links that start with "/./"; they must stay relative so the page works from
// /<repository>/. Inside Lovable there is no dist/index.html and this does nothing.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const file = "dist/index.html";
if (existsSync(file)) {
  const html = readFileSync(file, "utf8");
  const fixed = html.replaceAll('"/./', '"./');
  if (fixed !== html) writeFileSync(file, fixed);
  const absolute = fixed.match(/(?:src|href)="\/[^"]*"/g);
  if (absolute) {
    console.error(`Absolute paths left in ${file}: ${absolute.join(", ")}`);
    process.exit(1);
  }
  console.log(`${file}: all paths are relative`);
}

const fs = require('fs');
let failed = false;
for (const file of fs.readdirSync('.').filter(f => f.endsWith('.html'))) {
  const html = fs.readFileSync(file, 'utf8');
  for (const match of html.matchAll(/href="([^"]+)"/g)) {
    const href = match[1];
    if (/^(https?:|mailto:|tel:)/.test(href)) continue;
    const [path, anchor] = href.split('#');
    const target = path.split('?')[0] || file;
    if (!fs.existsSync(target) || (anchor && !fs.readFileSync(target,'utf8').includes(`id="${anchor}"`))) { console.error(file, href); failed = true; }
  }
}
if (failed) process.exit(1);
console.log('Internal links OK');

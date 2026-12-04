// Production build: compile Tailwind, then copy the static site into dist/ (what Vercel serves).
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'dist');

execSync('npx tailwindcss -i ./src/input.css -o ./css/style.css --minify', { cwd: root, stdio: 'inherit' });

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const item of ['index.html', 'css', 'js', 'assets']) {
  fs.cpSync(path.join(root, item), path.join(out, item), { recursive: true });
}
console.log('Built site into dist/');

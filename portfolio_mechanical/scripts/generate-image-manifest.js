import fs from 'fs';
import path from 'path';

const imageDir = path.resolve('public/assets/engineering-pics');
const outFile = path.resolve('public/engineering-images.json');
const allowed = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.PNG', '.JPG', '.JPEG', '.WEBP', '.GIF']);

const entries = fs.existsSync(imageDir)
  ? fs
      .readdirSync(imageDir)
      .filter((file) => allowed.has(path.extname(file)))
      .map((file, index) => ({
        id: index,
        src: `/assets/engineering-pics/${file}`,
        title: path.parse(file).name.replace(/[-_]/g, ' '),
      }))
  : [];

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(entries, null, 2));

console.log(`[image-manifest] ${entries.length} image(s) → ${outFile}`);

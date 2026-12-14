// Builds the site's photo masters in src/assets/photos/ (and public/og.jpg) from raw-data/.
// raw-data/ is gitignored, so this script is the record of how each committed image was made.
// Run: npm run prepare-images
//
// Rule from the owner: medal and trophy photos are never cropped (medal-wall, medal-flatlay, og).
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const raw = (...p) => path.join(root, 'raw-data', ...p);
const out = (...p) => path.join(root, 'src', 'assets', 'photos', ...p);

await mkdir(out(), { recursive: true });

const jobs = [
  // Medal wall + trophy table (hero). Full frame, no crop.
  { src: raw('CUP, HC.JPG'), dest: out('medal-wall.jpg'), width: 1600 },
  // Flat-lay of all medals (band). Full frame, no crop. Source is only 2047 px wide.
  { src: raw('HC.jpg'), dest: out('medal-flatlay.jpg'), width: 2047 },
  // 2016 closing ceremony, Hanoi: square crop around Duong and the banner.
  { src: raw('2016', 'Anh TTT.jpg'), dest: out('first-gold-2016.jpg'), width: 1200,
    extract: { left: 1150, top: 760, width: 1750, height: 1750 } },
  // SIMOC 2019, Singapore. Small original, used as is.
  { src: raw('Additional pictures', 'SIMOC.jpg'), dest: out('simoc-2019.jpg') },
  // APhO 2023, Ulaanbaatar.
  { src: raw('Additional pictures', 'Ảnh thi Olympic Vật lý châu Á APhO2023 tại Mông Cổ.jpg'), dest: out('apho-2023.jpg'), width: 1200 },
  // IPhO 2023 closing ceremony. The owner took this photo; the top 120 px held a press watermark
  // added when it was republished, so it is trimmed off. Replace with the original when available.
  { src: raw('Additional pictures', 'IPhO 2023.webp'), dest: out('ipho-2023.jpg'),
    extract: { left: 0, top: 120, width: 1200, height: 1066 } },
  // Labour Order presentation, Presidential Palace, Hanoi.
  { src: raw('Additional pictures', 'HCLD.jpg'), dest: out('labour-order.jpg'), width: 1600 },
  // Recent photo of Duong (sent 2026-12-13), closes the "2024–now" chapter. Kept whole here;
  // the page frames it 4:5 from the bottom, trimming only sky.
  { src: raw('Recent photo.jpg'), dest: out('recent.jpg') },
  // Ultimate Tracker finance dashboard, the owner's own data (approved for public use 2026-12-13).
  // PNG keeps the UI text crisp; Astro still serves WebP.
  { src: raw('Ultimate Tracker finance.png'), dest: out('ultimate-tracker.png'), format: 'png' },
];

for (const job of jobs) {
  let img = sharp(job.src).rotate(); // apply EXIF orientation
  if (job.extract) img = img.extract(job.extract);
  if (job.width) img = img.resize({ width: job.width, withoutEnlargement: true });
  img = job.format === 'png' ? img.png({ compressionLevel: 9 }) : img.jpeg({ quality: 82, mozjpeg: true });
  const info = await img.toFile(job.dest);
  console.log(`${path.basename(job.dest)}: ${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB`);
}

// Home-screen icon for iOS: the favicon in its light-theme colours, 180x180.
const touch = path.join(root, 'public', 'apple-touch-icon.png');
const touchInfo = await sharp(path.join(root, 'public', 'favicon.svg'), { density: 300 })
  .resize(180, 180)
  .flatten({ background: '#f4f6f9' })
  .png()
  .toFile(touch);
console.log(`apple-touch-icon.png: ${touchInfo.width}x${touchInfo.height}, ${Math.round(touchInfo.size / 1024)} KB`);

// Link-preview image: the medal flat-lay fitted inside 1200x630 on the page colour. Contain, never crop.
const og = path.join(root, 'public', 'og.jpg');
await mkdir(path.dirname(og), { recursive: true });
const ogInfo = await sharp(raw('HC.jpg'))
  .resize({ width: 1200, height: 630, fit: 'contain', background: '#f4f6f9' })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(og);
console.log(`og.jpg: ${ogInfo.width}x${ogInfo.height}, ${Math.round(ogInfo.size / 1024)} KB`);

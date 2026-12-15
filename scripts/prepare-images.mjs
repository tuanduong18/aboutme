// Builds the site's photo masters in src/assets/photos/ (and public/og.jpg) from raw-data/.
// raw-data/ is gitignored, so this script is the record of how each committed image was made.
// Run: npm run prepare-images
//
// Rule from the owner: medal and trophy photos are never cropped (medal-wall, medal-flatlay, og).
// Rule from the owner (PDPA): other people's faces and names are blurred unless they have agreed.
// The blur is baked into the master here, from the raw-data/ original, because the repo is public:
// a CSS blur, or an unblurred master in src/assets/, would publish the face anyway.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const raw = (...p) => path.join(root, 'raw-data', ...p);
const out = (...p) => path.join(root, 'src', 'assets', 'photos', ...p);

await mkdir(out(), { recursive: true });

// Heavy blur for the ellipses in `regions` ({ cx, cy, rx, ry } in source pixels): pixelate to 1/24,
// then smooth, so a face can be neither recognised nor recovered. Soft edges, the rest untouched.
async function blurRegions(input, regions) {
  const orig = await sharp(input).rotate().removeAlpha().toBuffer();
  const { width, height } = await sharp(orig).metadata();
  const small = await sharp(orig).resize(Math.round(width / 24), Math.round(height / 24)).toBuffer();
  const blurred = await sharp(small).resize(width, height, { kernel: 'nearest' }).blur(10).toBuffer();
  const ellipses = regions.map((r) => `<ellipse cx="${r.cx}" cy="${r.cy}" rx="${r.rx}" ry="${r.ry}" fill="#fff"/>`).join('');
  const mask = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><defs><filter id="f"><feGaussianBlur stdDeviation="4"/></filter></defs><g filter="url(#f)">${ellipses}</g></svg>`;
  const patch = await sharp(blurred).ensureAlpha().composite([{ input: Buffer.from(mask), blend: 'dest-in' }]).png().toBuffer();
  return sharp(orig).composite([{ input: patch }]).png().toBuffer();
}
const e = (cx, cy, rx, ry) => ({ cx, cy, rx, ry });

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
  // RC4 Inter-House Games, Sep 2024: Duong with the champions' cup and shield after Duong's house,
  // Aquila, won (sent 2026-12-15). Trophy photo: full frame, never cropped. Source is 960 px wide
  // and carried no EXIF or GPS; re-encoding keeps it that way.
  { src: raw('uni-2024-present', 'rc4', '2024-09-ihg-aquila-champions.jpg'), dest: out('rc4-ihg-2024.jpg') },
  // Aquila's dodgeball team at the Inter-House Games; Duong is third from the right, standing (sent
  // 2026-12-15). Blurred: Duong's 8 teammates and the 5 people in the background, right.
  { src: raw('uni-2024-present', 'rc4', 'ihg-dodgeball-team.jpg'), dest: out('rc4-dodgeball-team.jpg'),
    blur: [e(333, 335, 30, 38), e(405, 333, 30, 38), e(482, 318, 30, 38), e(576, 302, 30, 38), e(663, 307, 27, 36),
      e(798, 290, 28, 36), e(880, 253, 30, 38), e(612, 457, 30, 38),
      e(1069, 380, 15, 18), e(1113, 377, 15, 18), e(1163, 370, 15, 18), e(1212, 372, 16, 19), e(1275, 393, 13, 18)] },
  // VNCNUS freshmen orientation camp: the OG4 poster (Canva) of Duong and the co-leader (sent 2026-12-15).
  // Blurred: the co-leader's face and printed name, and 3 passers-by. Re-encoding drops the Canva XMP.
  { src: raw('uni-2024-present', 'vncnus-foc', 'og4-poster.png'), dest: out('foc-og4-poster.jpg'),
    blur: [e(372, 520, 100, 125), e(110, 848, 45, 125), e(52, 560, 30, 34), e(122, 515, 26, 30), e(660, 595, 28, 34)] },
  // The same camp: OG4 on a sports field; Duong is front row, centre, black T-shirt (sent 2026-12-15).
  // Blurred: the other 13. Players far off on the field are a few pixels tall and left as they are.
  { src: raw('uni-2024-present', 'vncnus-foc', 'og-group-film.jpg'), dest: out('foc-og4-group.jpg'), width: 1600,
    blur: [e(550, 482, 45, 55), e(650, 475, 42, 52), e(735, 508, 42, 52), e(803, 452, 42, 52), e(1008, 458, 38, 52),
      e(1142, 487, 40, 50), e(1133, 572, 40, 52), e(1238, 558, 40, 52), e(1286, 465, 40, 52), e(1372, 475, 40, 50),
      e(1440, 580, 42, 55), e(1542, 480, 40, 50), e(1576, 598, 42, 55)] },
  // Duong's first night ride with friends; Duong is fifth from the left, white shirt (sent 2026-12-15).
  // Blurred: the other 10. The source is a 1133 px wallpaper crop and carried no EXIF or GPS.
  { src: raw('uni-2024-present', 'life', 'night-cycling-first-ride.jpg'), dest: out('night-ride.jpg'),
    blur: [e(183, 256, 20, 24), e(252, 260, 20, 24), e(322, 227, 19, 24), e(399, 229, 20, 25), e(500, 227, 17, 23),
      e(546, 256, 19, 23), e(633, 257, 20, 24), e(684, 224, 19, 23), e(734, 244, 19, 24), e(843, 266, 20, 24)] },
  // Ultimate Tracker finance dashboard, the owner's own data (approved for public use 2026-12-13).
  // PNG keeps the UI text crisp; Astro still serves WebP.
  { src: raw('Ultimate Tracker finance.png'), dest: out('ultimate-tracker.png'), format: 'png' },
];

for (const job of jobs) {
  // apply EXIF orientation; blurRegions already has, and its output carries no EXIF
  let img = job.blur ? sharp(await blurRegions(job.src, job.blur)) : sharp(job.src).rotate();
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

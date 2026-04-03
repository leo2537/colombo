import { promises as fs } from 'fs';
import { createWriteStream } from 'fs';
import path from 'path';
import https from 'https';
import http from 'http';

const BASE_URL = 'https://www.colombo-lafamiglia.ch';

const assets = [
  // Logo and icons
  { url: `${BASE_URL}/wp-content/uploads/2025/11/colombo-logo.svg`, dest: 'public/images/colombo-logo.svg' },
  { url: `${BASE_URL}/wp-content/uploads/2025/11/pfeil.svg`, dest: 'public/images/pfeil.svg' },
  // Hero/featured
  { url: `${BASE_URL}/wp-content/uploads/2025/11/meridiani-featured.jpg`, dest: 'public/images/meridiani-featured.jpg' },
  // Hero slider backgrounds
  { url: `${BASE_URL}/wp-content/uploads/2025/11/slider1.webp`, dest: 'public/images/slider1.webp' },
  { url: `${BASE_URL}/wp-content/uploads/2025/11/slider2.webp`, dest: 'public/images/slider2.webp' },
  { url: `${BASE_URL}/wp-content/uploads/2025/11/slider3.webp`, dest: 'public/images/slider3.webp' },
  // Service images
  { url: `${BASE_URL}/wp-content/uploads/2025/11/home-interior.webp`, dest: 'public/images/home-interior.webp' },
  { url: `${BASE_URL}/wp-content/uploads/2025/11/home-licht.webp`, dest: 'public/images/home-licht.webp' },
  { url: `${BASE_URL}/wp-content/uploads/2025/11/home-hospitality.webp`, dest: 'public/images/home-hospitality.webp' },
  { url: `${BASE_URL}/wp-content/uploads/2025/11/home-architektur.webp`, dest: 'public/images/home-architektur.webp' },
  // Project thumbnails
  { url: `${BASE_URL}/wp-content/uploads/2025/11/Saratz_Lobby_11-scaled-1.jpg`, dest: 'public/images/projekt-hotel-saratz.jpg' },
  { url: `${BASE_URL}/wp-content/uploads/2025/11/Fortimo-12-Lii-scaled-1.jpg`, dest: 'public/images/projekt-fortimo.jpg' },
  { url: `${BASE_URL}/wp-content/uploads/2025/11/fitness-featured.jpg`, dest: 'public/images/projekt-fitnessstudio.jpg' },
  { url: `${BASE_URL}/wp-content/uploads/2025/11/Colombo_Kehrsiten_WEB-35.jpg`, dest: 'public/images/projekt-boathouse-kehrsiten.jpg' },
  { url: `${BASE_URL}/wp-content/uploads/2025/11/johnlay-202204_32-scaled-1.jpg`, dest: 'public/images/projekt-fuerigen.jpg' },
  { url: `${BASE_URL}/wp-content/uploads/2025/11/Colombo_Meggen_PRINT-5064-scaled-1.jpg`, dest: 'public/images/projekt-meggen.jpg' },
  { url: `${BASE_URL}/wp-content/uploads/2025/11/meridiani2-featured.jpg`, dest: 'public/images/projekt-meridiani.jpg' },
  { url: `${BASE_URL}/wp-content/uploads/2025/11/colombo-bsp-3.jpg`, dest: 'public/images/projekt-andermatt.jpg' },
  { url: `${BASE_URL}/wp-content/uploads/2025/11/Colombo_Stansstad_WEB-9.jpg`, dest: 'public/images/projekt-stansstad.jpg' },
  // News image
  { url: `${BASE_URL}/wp-content/uploads/2026/03/Highlight-Webseite-Blog-1024x576.jpg`, dest: 'public/images/news-lichtatelier.jpg' },
  // Favicons
  { url: `${BASE_URL}/wp-content/uploads/2025/12/cropped-colombo-favicon-32x32.png`, dest: 'public/seo/favicon-32x32.png' },
  { url: `${BASE_URL}/wp-content/uploads/2025/12/cropped-colombo-favicon-192x192.png`, dest: 'public/seo/favicon-192x192.png' },
  { url: `${BASE_URL}/wp-content/uploads/2025/12/cropped-colombo-favicon-180x180.png`, dest: 'public/seo/apple-touch-icon.png' },
  // Custom fonts
  { url: `${BASE_URL}/wp-content/uploads/useanyfont/1738Sixta-Regular.woff2`, dest: 'public/fonts/Sixta-Regular.woff2' },
  { url: `${BASE_URL}/wp-content/uploads/useanyfont/1738Sixta-Regular.woff`, dest: 'public/fonts/Sixta-Regular.woff' },
  { url: `${BASE_URL}/wp-content/uploads/useanyfont/4293Arboria-Book.woff2`, dest: 'public/fonts/Arboria-Book.woff2' },
  { url: `${BASE_URL}/wp-content/uploads/useanyfont/4293Arboria-Book.woff`, dest: 'public/fonts/Arboria-Book.woff' },
];

async function downloadFile(url, destPath) {
  await fs.mkdir(path.dirname(destPath), { recursive: true });

  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const file = createWriteStream(destPath);

    const request = protocol.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        'Accept': '*/*',
      }
    }, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        file.close();
        return downloadFile(response.headers.location, destPath).then(resolve).catch(reject);
      }
      if (response.statusCode !== 200) {
        file.close();
        reject(new Error(`HTTP ${response.statusCode} for ${url}`));
        return;
      }
      response.pipe(file);
      file.on('finish', () => { file.close(); resolve(); });
    });

    request.on('error', (err) => { file.close(); reject(err); });
    file.on('error', (err) => { reject(err); });
  });
}

async function downloadBatch(batch) {
  return Promise.allSettled(
    batch.map(async ({ url, dest }) => {
      try {
        await downloadFile(url, dest);
        console.log(`✓ ${dest}`);
      } catch (err) {
        console.error(`✗ ${dest}: ${err.message}`);
      }
    })
  );
}

async function main() {
  console.log(`Downloading ${assets.length} assets...`);
  const batchSize = 4;
  for (let i = 0; i < assets.length; i += batchSize) {
    await downloadBatch(assets.slice(i, i + batchSize));
  }
  console.log('Done.');
}

main();

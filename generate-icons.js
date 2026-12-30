const sharp = require('sharp');
const fs = require('node:fs/promises');
const path = require('node:path');

const icons = path.join(__dirname, 'public', 'icons');

function png(svg, size) {
  return sharp(Buffer.from(svg), { density: 576 })
    .resize(size, size)
    .png({ palette: true, colours: 128, dither: 0, compressionLevel: 9 })
    .toBuffer();
}

// The ICO directory points to one PNG per display scale.
function favicon(images) {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach((image, i) => {
    const entry = 6 + i * 16;
    header[entry] = header[entry + 1] = image.readUInt32BE(16);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(image.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += image.length;
  });
  return Buffer.concat([header, ...images]);
}

async function generateIcons() {
  const mark = await fs.readFile(path.join(icons, 'kangal.svg'), 'utf8');
  // The website uses the transparent mascot. Launchers supply their own masks.
  function tile(scale, radius = 0) {
    const inset = (100 - scale * 100) / 2;
    return mark.replace('<g ', `<rect width="100" height="100" rx="${radius}" fill="#ffcc58"/>
      <g transform="translate(${inset} ${inset}) scale(${scale})"><g `).replace('</svg>', '</g></svg>');
  }
  const rounded = tile(.92, 23);
  const square = tile(.92);
  const maskable = tile(.74);
  // Android status bar badges use only the alpha channel.
  const badge = mark.replace(/fill="#[a-f0-9]+"/g, 'fill="white"').replaceAll('#102f26', 'white');

  for (const [file, svg, size] of [
    ['icon-192.png', rounded, 192],
    ['icon-512.png', rounded, 512],
    ['maskable-512.png', maskable, 512],
    ['apple-touch-icon.png', square, 180],
    ['badge.png', badge, 96],
  ]) {
    await fs.writeFile(path.join(icons, file), await png(svg, size));
  }

  const images = await Promise.all([16, 32, 48].map(size => png(rounded, size)));
  await fs.writeFile(path.join(__dirname, 'src/app/favicon.ico'), favicon(images));
}

generateIcons().catch(error => {
  console.error(error);
  process.exitCode = 1;
});

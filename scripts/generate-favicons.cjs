const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Exact SVG representation of the Karwai Risks "KR" logo mark
const svgContent = `<svg viewBox="0 0 512 512" width="512" height="512" xmlns="http://www.w3.org/2000/svg">
  <!-- Deep Navy Dark Background -->
  <rect width="512" height="512" fill="#0A192F"/>

  <!-- Geometric 'K' - Vertical Stem (Thick White) -->
  <path d="M 125 90 L 125 422" stroke="#FFFFFF" stroke-width="64" stroke-linecap="square" />
  
  <!-- Geometric 'K' - Diagonal Arms (Thick White) -->
  <path d="M 125 256 L 365 90 M 125 256 L 365 422" stroke="#FFFFFF" stroke-width="64" stroke-linecap="square" />
  
  <!-- Integrated 'R' - Sky Blue (#38BDF8) inside the K nook -->
  <g>
    <!-- R Stem -->
    <path d="M 315 210 L 315 315" stroke="#38BDF8" stroke-width="32" stroke-linecap="round" />
    
    <!-- R Loop -->
    <path d="M 315 210 H 365 C 398 210 398 260 365 260 H 315" stroke="#38BDF8" stroke-width="32" stroke-linecap="round" stroke-linejoin="round" fill="none" />
    
    <!-- R Leg -->
    <path d="M 348 260 L 392 315" stroke="#38BDF8" stroke-width="32" stroke-linecap="round" />
  </g>
</svg>`;

const publicDir = path.join(__dirname, '../public');

async function generate() {
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // 1. Save SVG
  const svgPath = path.join(publicDir, 'favicon.svg');
  fs.writeFileSync(svgPath, svgContent, 'utf8');
  console.log('Saved favicon.svg');

  const svgBuffer = Buffer.from(svgContent);

  // 2. Generate PNG sizes required by Google, Apple, Chrome, Android, Windows
  const sizes = [
    { name: 'favicon-16x16.png', size: 16 },
    { name: 'favicon-32x32.png', size: 32 },
    { name: 'favicon-48x48.png', size: 48 }, // Google minimum standard
    { name: 'favicon-96x96.png', size: 96 },
    { name: 'favicon-144x144.png', size: 144 },
    { name: 'android-chrome-192x192.png', size: 192 }, // Google Search & Android high-res
    { name: 'android-chrome-512x512.png', size: 512 }, // PWA / Google Search 512
    { name: 'apple-touch-icon.png', size: 180 }, // iOS Apple Touch Icon
    { name: 'favicon.ico', size: 48 } // Standard fallback ico
  ];

  for (const item of sizes) {
    const outputPath = path.join(publicDir, item.name);
    await sharp(svgBuffer)
      .resize(item.size, item.size)
      .png()
      .toFile(outputPath);
    console.log(`Generated ${item.name} (${item.size}x${item.size})`);
  }

  // 3. Generate OpenGraph Image (1200x630) for social links / search previews
  const ogSvgContent = `<svg viewBox="0 0 1200 630" width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#0A192F"/>
    
    <!-- Logo Icon on Left -->
    <g transform="translate(150, 115) scale(0.78)">
      <rect width="512" height="512" rx="64" fill="#06140D" stroke="#D4AF37" stroke-width="8"/>
      <path d="M 125 90 L 125 422" stroke="#FFFFFF" stroke-width="64" stroke-linecap="square" />
      <path d="M 125 256 L 365 90 M 125 256 L 365 422" stroke="#FFFFFF" stroke-width="64" stroke-linecap="square" />
      <g>
        <path d="M 315 210 L 315 315" stroke="#38BDF8" stroke-width="32" stroke-linecap="round" />
        <path d="M 315 210 H 365 C 398 210 398 260 365 260 H 315" stroke="#38BDF8" stroke-width="32" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        <path d="M 348 260 L 392 315" stroke="#38BDF8" stroke-width="32" stroke-linecap="round" />
      </g>
    </g>

    <!-- Typography on Right -->
    <text x="620" y="270" fill="#FFFFFF" font-family="Georgia, serif" font-weight="bold" font-size="64" letter-spacing="4">KARWAI RISKS</text>
    <text x="620" y="340" fill="#D4AF37" font-family="sans-serif" font-weight="600" font-size="28" letter-spacing="6">CORPORATE &amp; PERSONAL RISK ADVISORY</text>
    <text x="620" y="400" fill="#94A3B8" font-family="sans-serif" font-size="22">27+ Years Trusted Insurance Advisors in Penang &amp; Malaysia</text>
  </svg>`;

  await sharp(Buffer.from(ogSvgContent))
    .resize(1200, 630)
    .png()
    .toFile(path.join(publicDir, 'og-image.png'));
  console.log('Generated og-image.png (1200x630)');

  // 4. Create site.webmanifest
  const manifest = {
    name: "Karwai Risk Management",
    short_name: "Karwai Risks",
    icons: [
      {
        src: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png"
      },
      {
        src: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png"
      }
    ],
    theme_color: "#0A192F",
    background_color: "#0A192F",
    display: "standalone"
  };

  fs.writeFileSync(
    path.join(publicDir, 'site.webmanifest'),
    JSON.stringify(manifest, null, 2),
    'utf8'
  );
  console.log('Saved site.webmanifest');
}

generate().catch(console.error);

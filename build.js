const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT_DIR = __dirname;
const DIST_DIR = path.join(ROOT_DIR, 'dist');

console.log('====================================================');
console.log('   Compiling Sumairah Infotech Website for Launch   ');
console.log('====================================================\n');

// 1. Prepare dist directory
if (fs.existsSync(DIST_DIR)) {
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
}
fs.mkdirSync(DIST_DIR, { recursive: true });
fs.mkdirSync(path.join(DIST_DIR, 'assets'), { recursive: true });

// Helper: Minify CSS
function minifyCSS(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
    .replace(/\s+/g, ' ')             // Collapse whitespace
    .replace(/\s*([{}:;,])\s*/g, '$1') // Remove spaces around delimiters
    .replace(/;}/g, '}')              // Remove trailing semicolons
    .trim();
}

// Helper: Minify JS safely
function minifyJS(js) {
  // Preserve URL strings like https://
  const placeholderMap = [];
  let counter = 0;

  // Protect strings containing // or /*
  const protectedCode = js.replace(/([`"'])(?:(?=(\\?))\2[\s\S])*?\1/g, (match) => {
    const key = `__STR_LITERAL_${counter++}__`;
    placeholderMap.push({ key, value: match });
    return key;
  });

  let cleaned = protectedCode
    .replace(/\/\*[\s\S]*?\*\//g, '')       // Multi-line comments
    .replace(/\/\/.*$/gm, '')               // Single-line comments
    .replace(/^\s*[\r\n]/gm, '')            // Empty lines
    .replace(/[ \t]+/g, ' ');               // Collapse spaces

  // Restore string literals
  for (const { key, value } of placeholderMap) {
    cleaned = cleaned.replace(key, () => value);
  }

  return cleaned.trim();
}

// Helper: Minify HTML
function minifyHTML(html) {
  return html
    .replace(/<!--(?!\[if)[\s\S]*?-->/g, '') // Remove standard comments
    .replace(/\r?\n\s*\r?\n/g, '\n')         // Collapse multiple blank lines
    .replace(/>\s+</g, '> <')               // Consolidate whitespace between tags
    .trim();
}

// 2. Read Source Files
const htmlSource = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
const cssSource = fs.readFileSync(path.join(ROOT_DIR, 'style.css'), 'utf8');
const jsSource = fs.readFileSync(path.join(ROOT_DIR, 'script.js'), 'utf8');

console.log('[1/5] Compiling and minifying CSS...');
const minifiedCSS = minifyCSS(cssSource);
fs.writeFileSync(path.join(DIST_DIR, 'style.css'), minifiedCSS, 'utf8');
fs.writeFileSync(path.join(DIST_DIR, 'style.min.css'), minifiedCSS, 'utf8');

console.log('[2/5] Compiling and minifying JavaScript...');
const minifiedJS = minifyJS(jsSource);
fs.writeFileSync(path.join(DIST_DIR, 'script.js'), minifiedJS, 'utf8');
fs.writeFileSync(path.join(DIST_DIR, 'script.min.js'), minifiedJS, 'utf8');

console.log('[3/5] Compiling and optimizing HTML...');
let compiledHTML = htmlSource
  .replace(/href="style\.css(\?[^"]*)?"/, 'href="style.min.css$1"')
  .replace(/src="script\.js(\?[^"]*)?"/, 'src="script.min.js$1"');
compiledHTML = minifyHTML(compiledHTML);
fs.writeFileSync(path.join(DIST_DIR, 'index.html'), compiledHTML, 'utf8');

// 4. Copy Assets and Configs
console.log('[4/5] Copying static assets, images, and deployment configurations...');
const filesToCopy = [
  'netlify.toml',
  '_redirects',
  '.htaccess',
  'favicon.svg',
  'logo.svg'
];

for (const file of filesToCopy) {
  const src = path.join(ROOT_DIR, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(DIST_DIR, file));
  }
}

// Copy root images
const rootFiles = fs.readdirSync(ROOT_DIR);
let rootImageCount = 0;
for (const file of rootFiles) {
  if (/\.(jpg|jpeg|png|svg|webp|gif|ico)$/i.test(file)) {
    fs.copyFileSync(path.join(ROOT_DIR, file), path.join(DIST_DIR, file));
    rootImageCount++;
  }
}

// Copy assets/ directory images
const assetsSrcDir = path.join(ROOT_DIR, 'assets');
let assetCount = 0;
if (fs.existsSync(assetsSrcDir)) {
  const assetFiles = fs.readdirSync(assetsSrcDir);
  for (const file of assetFiles) {
    if (/\.(jpg|jpeg|png|svg|webp|gif|ico)$/i.test(file)) {
      fs.copyFileSync(path.join(assetsSrcDir, file), path.join(DIST_DIR, 'assets', file));
      assetCount++;
    }
  }
}

// 5. Verify build integrity
console.log('[5/5] Verifying bundle integrity...');
const distHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
const assetReferences = [];
const regex = /(?:src|href)=["']([^"']+)["']/g;
let m;
while ((m = regex.exec(distHtml)) !== null) {
  const ref = m[1];
  if (!ref.startsWith('http') && !ref.startsWith('#') && !ref.startsWith('mailto:') && !ref.startsWith('tel:') && !ref.startsWith('data:')) {
    assetReferences.push(ref);
  }
}

let missingCount = 0;
for (const ref of assetReferences) {
  const cleanRef = ref.split('?')[0].split('#')[0];
  const targetPath = path.join(DIST_DIR, cleanRef);
  if (!fs.existsSync(targetPath)) {
    console.warn(`  [Warning] Missing asset referenced in HTML: ${cleanRef}`);
    missingCount++;
  }
}

if (missingCount === 0) {
  console.log('  -> All HTML asset references verified successfully!');
}

// 6. Create deployment zip
console.log('\nCreating production deployment archive (sumairah_website_deploy.zip)...');
try {
  const zipCmd = `powershell -Command "Compress-Archive -Path '${DIST_DIR}\\*' -DestinationPath '${path.join(ROOT_DIR, 'sumairah_website_deploy.zip')}' -Force"`;
  execSync(zipCmd, { stdio: 'pipe' });
  console.log('  -> sumairah_website_deploy.zip generated successfully.');
} catch (err) {
  console.warn('  -> Zip generation skipped or encountered warning:', err.message);
}

// Summary Statistics
function getFileSize(filePath) {
  const stat = fs.statSync(filePath);
  return (stat.size / 1024).toFixed(2);
}

console.log('\n====================================================');
console.log('               COMPILATION REPORT                   ');
console.log('====================================================');
console.log(`- HTML:   ${getFileSize(path.join(ROOT_DIR, 'index.html'))} KB -> ${getFileSize(path.join(DIST_DIR, 'index.html'))} KB (compiled)`);
console.log(`- CSS:    ${getFileSize(path.join(ROOT_DIR, 'style.css'))} KB -> ${getFileSize(path.join(DIST_DIR, 'style.min.css'))} KB (minified)`);
console.log(`- JS:     ${getFileSize(path.join(ROOT_DIR, 'script.js'))} KB -> ${getFileSize(path.join(DIST_DIR, 'script.min.js'))} KB (minified)`);
console.log(`- Assets: ${rootImageCount} root images + ${assetCount} assets/ images bundled`);
console.log(`- Output: ${DIST_DIR}`);
console.log('====================================================\n');
console.log('BUILD STATUS: Ready for Launch!');

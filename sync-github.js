const { execSync } = require('child_process');
const path = require('path');

const ROOT_DIR = __dirname;

function run(cmd, options = {}) {
  return execSync(cmd, {
    cwd: ROOT_DIR,
    stdio: options.capture ? 'pipe' : 'inherit',
    encoding: 'utf8'
  });
}

// Ensure Git is reachable on Windows even if current shell PATH is stale
const gitPath = 'C:\\Program Files\\Git\\cmd';
if (process.platform === 'win32' && !process.env.PATH.includes(gitPath)) {
  process.env.PATH = `${process.env.PATH};${gitPath}`;
}

console.log('====================================================');
console.log('   Sumairah Infotech - Build & Sync to GitHub       ');
console.log('====================================================\n');

// 1. Run build verification first
console.log('[1/4] Verifying & compiling website...');
run('node build.js');

// 2. Check git status
console.log('\n[2/4] Checking for website updates...');
const status = run('git status --porcelain', { capture: true }).trim();

if (!status) {
  console.log('  -> No new file changes detected.');
  const ahead = run('git rev-list --count origin/main..HEAD', { capture: true }).trim();
  if (ahead !== '0') {
    console.log(`\n[3/4] Pushing ${ahead} pending local commit(s) to GitHub...`);
    run('git push origin main');
    console.log('\n[4/4] GitHub & www.sumairahinfotech.site synced!');
  } else {
    console.log('  -> GitHub repository is already up to date.');
  }
  process.exit(0);
}

// 3. Stage & commit
const customMsg = process.argv.slice(2).join(' ').trim();
const now = new Date();
const timestamp = now.toISOString().replace('T', ' ').slice(0, 16);
const commitMsg = customMsg || `Update website (${timestamp})`;

console.log('[3/4] Staging and committing updates...');
run('git add -A');
run(`git commit -m "${commitMsg.replace(/"/g, '\\"')}"`);

// 4. Push to GitHub (triggers Netlify auto-deploy to www.sumairahinfotech.site)
console.log('\n[4/4] Pushing updates to GitHub (origin/main)...');
run('git push origin main');

console.log('\n====================================================');
console.log('   SUCCESS: GitHub & Live Website Updated!          ');
console.log('   Repo: https://github.com/zakinsemc-alt/sumairahinfotech');
console.log('   Live: https://www.sumairahinfotech.site');
console.log('====================================================');

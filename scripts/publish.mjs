import { execSync } from 'node:child_process';

function run(cmd) {
  console.log(`> ${cmd}`);
  execSync(cmd, { stdio: 'inherit' });
}

run('npm run validate');
run('npm run index');
run('git add -A');
try {
  run('git commit -m "chore(assets): publish updated asset catalog"');
} catch {
  console.log('Nothing new to commit.');
}
run('git push');
try {
  run('gh workflow run publish.yml');
} catch {
  console.log('Note: run `gh workflow run publish.yml` after authenticating with `gh auth login`.');
}

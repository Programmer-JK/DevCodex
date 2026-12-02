import { execSync } from 'node:child_process';

// Restore the real-books-only catalog after the samples-included E2E build.
export default () => { execSync('node scripts/import-books.mjs', { stdio: 'inherit' }); };

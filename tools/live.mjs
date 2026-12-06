// Keep bundled Vite assets; remote executable updates require signed releases.
import { writeFileSync } from 'node:fs';
const ver = Number(process.env.LIVE_VERSION || Math.floor(Date.now() / 1000));
writeFileSync('dist/live-version.txt', String(ver));

import { mkdirSync, writeFileSync } from 'node:fs';

const line =
  'By late 2027 AI agents will hold their own Bitcoin wallets and pay each other for work, until the first agent-caused flash crash makes humans impose spending limits.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);

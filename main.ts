import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', "By late 2027, AI agents will hold their own Bitcoin wallets and pay each other for work, but the first agent-caused flash crash will make humans demand spending limits.");

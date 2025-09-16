// Placeholder: generate typed API client from /contracts/api.yaml
// In real use, wire openapi-typescript or openapi-generator here.
import fs from 'node:fs';
const outDir = new URL('../src/generated', import.meta.url);
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(new URL('client.ts', outDir), `// generated client placeholder\nexport const ping=()=> 'ok';\n`);
console.log('Generated client placeholder at packages/core/src/generated/client.ts');

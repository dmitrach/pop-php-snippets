import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { parseJsonc } = require('./jsonc.cjs');

const snippetsFile = 'php-global.code-snippets';
const manifest = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const snippetContribution = manifest.contributes?.snippets?.find(entry => entry.path === `./${snippetsFile}`);
if (snippetContribution?.language !== 'php') {
  console.error(`package.json must contribute ${snippetsFile} to the php language.`);
  process.exit(1);
}

let snippets;
try {
  snippets = parseJsonc(fs.readFileSync(snippetsFile, 'utf8'));
} catch (error) {
  console.error(`${snippetsFile}: invalid JSONC: ${error.message}`);
  process.exit(1);
}

const errors = [];
if (!snippets || typeof snippets !== 'object' || Array.isArray(snippets)) {
  throw new Error('Snippet file must contain an object.');
}

const prefixOwners = new Map();
const definitions = Object.entries(snippets);

for (const [name, snippet] of definitions) {
  if (!snippet || typeof snippet !== 'object' || Array.isArray(snippet)) {
    errors.push(`${name}: definition must be an object`);
    continue;
  }

  const hasValidBody = typeof snippet.body === 'string'
    || (Array.isArray(snippet.body) && snippet.body.every(line => typeof line === 'string'));
  if (!hasValidBody) {
    errors.push(`${name}: body must be a string or an array of strings`);
  } else if (!snippet.body.length || (typeof snippet.body === 'string' && !snippet.body.trim())) {
    errors.push(`${name}: body must not be empty`);
  }

  const prefixes = typeof snippet.prefix === 'string' ? [snippet.prefix] : snippet.prefix;
  if (!Array.isArray(prefixes) || prefixes.length === 0 || prefixes.some(prefix => typeof prefix !== 'string' || !prefix.trim())) {
    errors.push(`${name}: prefix must be a non-empty string or array of non-empty strings`);
  } else {
    for (const prefix of prefixes) {
      const owners = prefixOwners.get(prefix) ?? [];
      owners.push(name);
      prefixOwners.set(prefix, owners);
    }
  }

  if (snippet.scope !== undefined && snippet.scope !== 'php') {
    errors.push(`${name}: scope must be "php" when specified`);
  }
  if (typeof snippet.description !== 'string' || !snippet.description.trim()) {
    errors.push(`${name}: description must be a non-empty string`);
  }
}

for (const [prefix, owners] of prefixOwners) {
  if (owners.length > 1) errors.push(`duplicate prefix ${JSON.stringify(prefix)} is used by: ${owners.join(', ')}`);
}
if (errors.length) {
  for (const error of errors) console.error(`ERROR: ${error}`);
  process.exit(1);
}

console.log(`Validated ${definitions.length} snippet definitions and ${prefixOwners.size} unique prefixes.`);

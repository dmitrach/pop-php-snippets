const vscode = require('vscode');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawnSync } = require('node:child_process');
const assert = require('node:assert/strict');
const { parseJsonc } = require(path.resolve(__dirname, '../../../scripts/jsonc.cjs'));

const snippetsPath = path.resolve(__dirname, '../../../php-global.code-snippets');
const snippets = parseJsonc(fs.readFileSync(snippetsPath, 'utf8'));

function phpFixture(name, expanded) {
  const lowerName = name.toLowerCase();
  if (/^<\?php\b/.test(expanded)) return expanded;
  if (/^(?:abstract )?(?:class|interface|trait)\b/.test(expanded)) return `<?php\n${expanded}`;
  if (lowerName.includes('method for an interface')) return `<?php\ninterface Smoke {\n${expanded}\n}`;
  if (lowerName.includes('abstract')) return `<?php\nabstract class Smoke {\n${expanded}\n}`;
  if (lowerName.includes('property promotion') && !lowerName.includes('multiline constructor')) {
    return `<?php\nclass Smoke { public function __construct(${expanded}) {} }`;
  }
  if (lowerName.includes('anonymous') || lowerName.includes('arrow function')) return `<?php\n$callable = ${expanded};`;
  if (lowerName.includes('method') || lowerName.includes('function') || lowerName.includes('property')
      || lowerName.includes('constant') || lowerName.includes('constructor')) {
    return `<?php\nclass Smoke {\n${expanded}\n}`;
  }
  return `<?php\n${expanded}`;
}

function lintPhp(name, expanded) {
  const fixture = path.join(os.tmpdir(), `snippet-${process.pid}.php`);
  fs.writeFileSync(fixture, phpFixture(name, expanded));
  try {
    const result = spawnSync('php', ['-l', fixture], { encoding: 'utf8' });
    assert.equal(result.status, 0, `${name} generated invalid PHP:\n${result.stderr || result.stdout}`);
  } finally {
    fs.rmSync(fixture, { force: true });
  }
}

function snippetVariants(body) {
  const variants = [['default', body]];
  for (const match of body.matchAll(/\$\{(\d+)\|([^{}]*?)\|\}/g)) {
    for (const option of match[2].split(',')) {
      variants.push([`choice ${match[1]}: ${option}`, body.replace(match[0], option)]);
    }
  }
  return variants;
}

suite('PHP snippet expansion', () => {
  test('loads the PHP snippets extension manifest', () => {
    const extension = vscode.extensions.getExtension('dmitrach.pop-php-snippets');
    assert.ok(extension, 'Pop PHP Snippets extension was not loaded');
    assert.ok(extension.packageJSON.contributes.snippets.some(entry =>
      entry.language === 'php' && entry.path === './php-global.code-snippets'));
  });

  for (const [name, definition] of Object.entries(snippets)) {
    const body = Array.isArray(definition.body) ? definition.body.join('\n') : definition.body;
    for (const [variant, snippet] of snippetVariants(body)) {
      test(variant === 'default' ? name : `${name} (${variant})`, async () => {
        const document = await vscode.workspace.openTextDocument({ language: 'php', content: '' });
        await vscode.window.showTextDocument(document);
        try {
          await vscode.commands.executeCommand('editor.action.insertSnippet', { snippet });
          const expanded = document.getText();
          assert.ok(expanded.trim(), `${name} expanded to empty text`);
          assert.doesNotMatch(expanded, /\$\{(?:\d|TM_|RANDOM|CLIPBOARD)/, `${name} left an unresolved placeholder: ${expanded}`);
          lintPhp(name, expanded);
        } finally {
          await vscode.commands.executeCommand('workbench.action.closeActiveEditor');
        }
      });
    }
  }
});

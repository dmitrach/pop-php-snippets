import { runTests } from '@vscode/test-electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'extension');
const extensionDevelopmentPath = path.resolve(root, '../../..');
await runTests({
  extensionDevelopmentPath,
  extensionTestsPath: path.join(root, 'test.js'),
  ...(process.env.VSCODE_EXECUTABLE_PATH ? { vscodeExecutablePath: process.env.VSCODE_EXECUTABLE_PATH } : {}),
  launchArgs: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
});

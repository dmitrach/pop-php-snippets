const Mocha = require('mocha');
const path = require('node:path');

async function run() {
  const mocha = new Mocha({ ui: 'tdd', reporter: 'spec', timeout: 10000 });
  mocha.addFile(path.join(__dirname, 'suite.js'));
  await mocha.loadFilesAsync();

  return new Promise((resolve, reject) => {
    mocha.run(failures => {
      if (failures > 0) reject(new Error(`${failures} VS Code snippet test(s) failed.`));
      else resolve();
    });
  });
}

module.exports = { run };

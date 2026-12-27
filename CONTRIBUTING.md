# Contributing and checks

## Prerequisites

Install Node.js 22 or later, npm, and PHP 8.3 or later. PHP must be available as `php` in `PATH`. The VS Code integration test also needs network access on its first run to download a VS Code test build from `update.code.visualstudio.com`.

Install the pinned Node dependencies once:

```sh
npm ci
```

## Run checks independently

Structural validation parses `php-global.code-snippets` as JSONC, validates snippet fields and non-empty bodies, and checks that prefixes are unique. It does not need PHP or network access:

```sh
npm test
```

The VS Code integration suite loads this extension in the Extension Host, expands every snippet body and each selectable choice, checks for unresolved placeholders, and runs `php -l` on each expanded result. It requires PHP. To use an already installed VS Code instead of downloading a test build, set `VSCODE_EXECUTABLE_PATH`:

```sh
VSCODE_EXECUTABLE_PATH=/usr/share/code/code npm run test:vscode
```

Without that variable, the first run downloads VS Code from `update.code.visualstudio.com`. For Windows, point the variable to `Code.exe`; on macOS, point it to `Visual Studio Code.app/Contents/MacOS/Electron`.

## Run all checks together

```sh
npm run test:all
```

This runs `npm test` followed by `npm run test:vscode`. The structural check is separate so it can be run quickly on its own; the VS Code suite performs PHP lint on the snippets it expands.

The VS Code suite chooses a PHP context for linting based on each snippet's name. This is a smoke-test heuristic; a passing lint result does not replace review of the generated code in its intended PHP construct.

## Docker

Docker must be installed and running. Rebuild after changing the Dockerfile:

```sh
docker build --no-cache -t pop-php-snippets .
docker run --rm pop-php-snippets
```

The image includes the shared libraries required by VS Code/Electron and Xvfb with `xauth` for headless startup.

## GitHub Actions

The CI workflow runs the full test suite on pushes and pull requests using a GitHub-hosted Ubuntu runner.

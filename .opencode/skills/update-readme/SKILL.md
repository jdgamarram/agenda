---
name: update-readme
description: Update README.md to stay in sync with the project's actual build, usage, and structure
---

## What it does

Keeps `README.md` accurate by inspecting the current project state (package.json scripts, tsconfig output paths, source files, test files, exit codes) and updating any stale content.

## When to use

Use this when:
- A script in `package.json` has been added, removed, or renamed
- The build output path changed (e.g., `rootDir` in tsconfig)
- A CLI argument, flag, or exit code has been added/removed
- Source files or modules have been renamed or restructured
- Tests have been added or removed
- The questions file format has changed
- The session flow or feature set has changed
- The user explicitly asks to update the README

## How it works

1. Read `README.md` to understand the current documented state.
2. Read `package.json` to get current scripts, main entry, and bin paths.
3. Read `tsconfig.json` to determine the actual build output directory structure (check `outDir` and `rootDir`).
4. Read `src/cli.ts` to find current CLI argument parsing and exit codes.
5. Read `src/parser.ts` if needed to understand the current questions file format.
6. Read `src/session.ts` if needed to understand the current session flow.
7. Read test file names from `tests/` to verify the test commands section.
8. Compare everything found against what `README.md` says and make corrections:
   - Fix stale paths in the Usage section (e.g., `node dist/cli.js` → `node dist/src/cli.js`).
   - Fix stale script commands in the Commands table.
   - Update descriptions if the feature set has changed.
   - Update the questions file format section if parsing rules changed.
   - Update the "How It Works" section if session logic changed.
   - Add/remove exit codes as needed.
   - Add/remove test entries if test files were added/removed.
9. After editing, run `npm run build` to confirm the project still compiles.

## Rules

- Never remove the Usage or basic description sections.
- Never add emojis unless they already exist in the file.
- Keep the same tone: concise, direct, markdown tables for structured info.
- Preserve existing formatting (indentation, table style, code blocks).
- If the README has a "## License" section, leave it unchanged.
- If unsure about something, keep the existing content rather than guessing.

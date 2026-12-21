// PreToolUse hook: block edits to existing fixtures. Exit code 2 blocks the tool call.
import { existsSync, readFileSync } from 'node:fs';

const { tool_input = {} } = JSON.parse(readFileSync(0, 'utf8'));
const path = (tool_input.file_path ?? '').replaceAll('\\', '/');

if (path.includes('/test/fixtures/') && existsSync(path)) {
  console.error('Fixtures are captured evidence. Add a new dated file instead of editing this one.');
  process.exit(2);
}

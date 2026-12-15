#!/usr/bin/env node
// /thinwindow:resume: prints this project's latest session brief (written by
// the Stop hook) in its ≤ 150-token short form, for a fresh session.
//
//   node resume.mjs <plugin data dir> <project dir>
//
// Always exits 0, so Claude reads "no brief" instead of a failed command.
import { resolve } from 'node:path';
import { resumeText } from '../../hooks/lib/brief.mjs';

// The skill passes each folder with a trailing slash; the brief's folder is
// keyed on the path without it.
const [dataDir, projectDir] = process.argv.slice(2).map((p) => (p ? resolve(p) : p));
try {
  process.stdout.write(resumeText({ dataDir, projectDir }));
} catch {
  process.stdout.write('No ThinWindow brief could be read for this project.\n');
}

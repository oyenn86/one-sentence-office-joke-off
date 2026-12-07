#!/usr/bin/env node
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

// One original office-life joke, emitted as the contest's single text artifact.
const joke = "I found a free hour on my calendar; Outlook booked it for a retrospective on how I found it.";
const output = resolve(process.argv[2] ?? '/output/entry.txt');
await mkdir(dirname(output), { recursive: true });
await writeFile(output, joke, 'utf8');

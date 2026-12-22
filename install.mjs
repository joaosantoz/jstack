#!/usr/bin/env node

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const source = path.join(path.dirname(fileURLToPath(import.meta.url)), "skills");
const destinations = [".claude/skills", ".agents/skills"].map((folder) => path.join(os.homedir(), folder));

function linkTarget(location) {
  const stat = fs.lstatSync(location, { throwIfNoEntry: false });
  if (!stat) return null;
  return stat.isSymbolicLink() ? path.resolve(path.dirname(location), fs.readlinkSync(location)) : location;
}

function install(name, destination) {
  const skill = path.join(source, name);
  const location = path.join(destination, name);
  const target = linkTarget(location);
  if (target === skill) return true;
  if (target) {
    console.error(`skipped: ${location} already exists`);
    return false;
  }
  fs.symlinkSync(skill, location);
  console.log(`linked: ${location}`);
  return true;
}

const names = fs.readdirSync(source).filter((name) => fs.existsSync(path.join(source, name, "SKILL.md")));
const results = destinations.flatMap((destination) => {
  fs.mkdirSync(destination, { recursive: true });
  return names.map((name) => install(name, destination));
});

console.log(`${results.filter(Boolean).length} of ${results.length} links ready`);
process.exitCode = results.every(Boolean) ? 0 : 1;

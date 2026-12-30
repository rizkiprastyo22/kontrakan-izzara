import { describe, expect, it } from 'vitest';

declare const process: { cwd(): string };
declare function require(name: string): unknown;
const { readFileSync } = require('node:fs') as { readFileSync(path: string, encoding: string): string };
const { join } = require('node:path') as { join(...parts: string[]): string };

const root = process.cwd();
const template = readFileSync(join(root, 'src/app/app.ts'), 'utf8');
const logic = readFileSync(join(root, 'src/app/kontrakan-logic.ts'), 'utf8');
const css = readFileSync(join(root, 'src/styles.css'), 'utf8');

function usedClasses(): Set<string> {
  const classes = new Set<string>();
  for (const source of [template, logic]) {
    for (const match of source.matchAll(/class="([^"]+)"/g)) {
      const cleaned = match[1].replace(/\$\{[^}]*\}/g, ' ');
      for (const name of cleaned.split(/\s+/)) {
        if (/^[A-Za-z_][\w-]*$/.test(name)) classes.add(name);
      }
    }
    for (const match of source.matchAll(/classList\.(?:add|toggle|remove)\('([\w-]+)'/g)) classes.add(match[1]);
    for (const match of source.matchAll(/'(is-[\w-]+)'/g)) classes.add(match[1]);
  }
  return classes;
}

function selectorClasses(source: string): Set<string> {
  const withoutComments = source.replace(/\/\*[\s\S]*?\*\//g, '');
  const classes = new Set<string>();
  for (const match of withoutComments.matchAll(/([^{}]+)\{/g)) {
    for (const name of match[1].matchAll(/\.([A-Za-z_][\w-]*)/g)) classes.add(name[1]);
  }
  return classes;
}

describe('CSS visual parity coverage', () => {
  it('every class used by template and dynamic rendering has a CSS rule', () => {
    const covered = selectorClasses(css);
    const missing = [...usedClasses()].filter((name) => !covered.has(name));
    expect(missing).toEqual([]);
  });

  it('CSS has balanced braces and no orphan declaration blocks', () => {
    const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
    expect(withoutComments.split('{').length).toBe(withoutComments.split('}').length);
    // Deklarasi di kedalaman 0 adalah blok yatim tanpa selektor.
    let depth = 0; const orphans: string[] = [];
    for (const chunk of withoutComments.split(/(?=[{}])/)) {
      if (chunk.startsWith('{')) depth++;
      else if (chunk.startsWith('}')) depth--;
      else if (depth === 0 && /(?:^|;)\s*[a-z-]+\s*:[^;]+;/.test(chunk) && !chunk.includes('@import')) orphans.push(chunk.trim());
    }
    expect(orphans).toEqual([]);
  });

  it('mobile focal, map embed, splash and scrollspy rules survive', () => {
    for (const needle of [
      '.focal-kitchen { object-position: center 74% !important; }',
      'max-height: min(560px, 72svh)',
      '.nav-links a.is-active',
      '@media (hover:hover) and (pointer:fine)',
      '.map-frame',
      '.preloader',
      '.faq-item',
    ]) expect(css, needle).toContain(needle);
  });

  it('no forbidden separators, internal text or inline handlers', () => {
    const all = template + logic;
    for (const needle of ['·', '—', '–', 'In plain words', 'Plainly', 'Bahasa awamnya', 'onclick=', 'Bahan Presentasi', 'MoSCoW']) {
      expect(all, needle).not.toContain(needle);
    }
  });
});

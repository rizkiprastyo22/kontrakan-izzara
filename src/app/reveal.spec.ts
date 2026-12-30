import { beforeAll, describe, expect, it } from 'vitest';
import { initKontrakan } from './kontrakan-logic';

declare const process: { cwd(): string };
declare function require(name: string): unknown;
const { readFileSync } = require('node:fs') as { readFileSync(path: string, encoding: string): string };
const { join } = require('node:path') as { join(...parts: string[]): string };

type Entry = { target: Element; isIntersecting: boolean; boundingClientRect: { bottom: number } };

describe('Kontrakan Izzara scroll reveal fade in', () => {
  const observed = new Set<Element>();
  let callback: (entries: Entry[]) => void = () => undefined;
  let options: IntersectionObserverInit | undefined;

  beforeAll(() => {
    const app = readFileSync(join(process.cwd(), 'src/app/app.ts'), 'utf8');
    const template = app.split('template: `')[1].split('`,\n})')[0].replace(/\\`/g, '`').replace(/\\\$\{/g, '${');
    document.body.innerHTML = template;
    window.matchMedia = ((query: string) => ({
      matches: false, media: query, onchange: null,
      addEventListener: () => undefined, removeEventListener: () => undefined,
      addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false,
    })) as typeof window.matchMedia;
    class MockIntersectionObserver {
      constructor(cb: (entries: Entry[]) => void, opts?: IntersectionObserverInit) {
        callback = cb;
        options = opts;
      }
      observe(el: Element) { observed.add(el); }
      unobserve(el: Element) { observed.delete(el); }
      disconnect() { observed.clear(); }
    }
    (window as unknown as { IntersectionObserver: unknown }).IntersectionObserver = MockIntersectionObserver;
    initKontrakan();
  });

  it('semua section utama punya target reveal yang diobserve', () => {
    for (const id of ['hemat', 'suasana-harian', 'gaya-hidup', 'lokasi', 'simulasi', 'faq', 'kontak']) {
      const section = document.getElementById(id);
      expect(section, id).not.toBeNull();
      const targets = [...(section?.querySelectorAll('.reveal') ?? [])];
      expect(targets.length, id).toBeGreaterThan(1);
      // Kepala section wajib ikut fade in, bukan hanya kartu isi.
      expect(section?.querySelector('.section-head')?.classList.contains('reveal'), id).toBe(true);
      targets.forEach((el) => expect(observed.has(el), id).toBe(true));
    }
    expect(options?.threshold).toBe(0);
    expect(options?.rootMargin).toContain('-10%');
  });

  it('section masuk viewport mendapat is-revealed sekali lalu berhenti diobserve', () => {
    const head = document.querySelector('#lokasi .section-head') as Element;
    expect(head.classList.contains('reveal')).toBe(true);
    expect(head.classList.contains('is-revealed')).toBe(false);
    callback([{ target: head, isIntersecting: false, boundingClientRect: { bottom: 900 } }]);
    expect(head.classList.contains('is-revealed')).toBe(false);
    callback([{ target: head, isIntersecting: true, boundingClientRect: { bottom: 400 } }]);
    expect(head.classList.contains('is-revealed')).toBe(true);
    expect((head as HTMLElement).dataset['revealed']).toBe('true');
    expect(observed.has(head)).toBe(false);
  });

  it('elemen yang sudah terlewati di atas viewport langsung tampil', () => {
    const head = document.querySelector('#hemat .section-head') as Element;
    callback([{ target: head, isIntersecting: false, boundingClientRect: { bottom: -10 } }]);
    expect(head.classList.contains('is-revealed')).toBe(true);
    expect(observed.has(head)).toBe(false);
  });
});

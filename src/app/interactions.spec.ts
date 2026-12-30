import { beforeAll, describe, expect, it } from 'vitest';
import { initKontrakan } from './kontrakan-logic';

declare const process: { cwd(): string };
declare function require(name: string): unknown;
const { readFileSync } = require('node:fs') as { readFileSync(path: string, encoding: string): string };
const { join } = require('node:path') as { join(...parts: string[]): string };

const tick = () => new Promise((resolve) => setTimeout(resolve, 40));

describe('Kontrakan Izzara interactions', () => {
  beforeAll(() => {
    const app = readFileSync(join(process.cwd(), 'src/app/app.ts'), 'utf8');
    const template = app.split('template: `')[1].split('`,\n})')[0].replace(/\\`/g, '`').replace(/\\\$\{/g, '${');
    document.body.innerHTML = template;
    window.matchMedia = ((query: string) => ({
      matches: true, media: query, onchange: null,
      addEventListener: () => undefined, removeEventListener: () => undefined,
      addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false,
    })) as typeof window.matchMedia;
    initKontrakan();
  });

  it('loading screen Fano tampil dengan mantra tiga kata', () => {
    expect(document.getElementById('preloader')).not.toBeNull();
    expect(document.querySelector('.preloader-sub')?.textContent).toContain('Pulang Jadi Tenang');
    expect(document.getElementById('skipPreloaderBtn')).not.toBeNull();
  });

  it('accordion FAQ buka tutup semua item dua putaran', async () => {
    const count = document.querySelectorAll('[data-action="faq"]').length;
    expect(count).toBeGreaterThan(0);
    for (let round = 0; round < 2; round++) {
      for (let i = 0; i < count; i++) {
        // Render ulang mengganti elemen, jadi query ulang tiap klik.
        const button = document.querySelectorAll<HTMLButtonElement>('[data-action="faq"]')[i];
        const before = button.getAttribute('aria-expanded');
        button.click();
        await tick();
        const fresh = document.querySelectorAll<HTMLButtonElement>('[data-action="faq"]')[i];
        expect(fresh.getAttribute('aria-expanded')).not.toBe(before);
        const answer = document.getElementById(fresh.getAttribute('aria-controls') ?? '');
        expect(answer?.hidden).toBe(fresh.getAttribute('aria-expanded') !== 'true');
      }
    }
  });

  it('klik tab lalu scroll tidak pernah menghasilkan dua aktif per navigasi', async () => {
    const sections = ['hemat', 'suasana-harian', 'gaya-hidup', 'lokasi', 'simulasi', 'faq', 'kontak'];
    sections.forEach((id, i) => {
      const el = document.getElementById(id);
      if (el) Object.defineProperty(el, 'offsetTop', { value: i * 1000, configurable: true });
    });
    const links = [...document.querySelectorAll<HTMLAnchorElement>('.nav-links a[href^="#"]')];
    expect(links.length).toBeGreaterThan(1);
    links[2].click();
    for (const y of [0, 1500, 3500, 5500, 500]) {
      Object.defineProperty(window, 'scrollY', { value: y, configurable: true });
      window.dispatchEvent(new Event('scroll'));
      await tick(); await tick();
      const active = links.filter((a) => a.classList.contains('is-active'));
      expect(active.length).toBe(1);
      expect(active[0].getAttribute('aria-current')).toBe('true');
      const mobileActive = [...document.querySelectorAll('.mobile-nav a.is-active')];
      expect(mobileActive.length).toBeLessThanOrEqual(1);
      if (mobileActive.length) expect(mobileActive[0].getAttribute('href')).toBe(active[0].getAttribute('href'));
    }
  });

  it('prefers-reduced-motion: semua section langsung tampil tanpa tersembunyi', () => {
    const heads = [...document.querySelectorAll('main section .section-head')];
    expect(heads.length).toBe(7);
    heads.forEach((el) => {
      expect(el.classList.contains('is-revealed')).toBe(true);
      expect(el.classList.contains('reveal')).toBe(false);
    });
  });

  it('embed Google Maps asli tampil di situs live', () => {
    const frames = document.querySelectorAll('iframe.map-frame');
    expect(frames.length).toBe(1);
    const src = frames[0].getAttribute('src') ?? '';
    expect(src).toContain('https://www.google.com/maps?q=');
    expect(decodeURIComponent(src)).toContain('Cluster Izzara Serpong, Pamulang, Tangerang Selatan');
    expect(src).toContain('output=embed');
    expect(frames[0].getAttribute('title')).toContain('Cluster Izzara Serpong');
    expect(frames[0].getAttribute('loading')).toBe('lazy');
    expect(document.body.textContent).toContain('Buka Google Maps');
  });
});

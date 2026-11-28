import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { realizations } from './realizations';

const webRoot = path.resolve(__dirname, '../..');
const publicDir = path.join(webRoot, 'public');

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return sourceFiles(full);
    return /\.(tsx?|css)$/.test(name) && !name.endsWith('.test.ts') ? [full] : [];
  });
}

describe('self-hosted realization media', () => {
  it('every realization has unique code and both derivatives on disk', () => {
    expect(new Set(realizations.map((item) => item.code)).size).toBe(realizations.length);
    for (const item of realizations) {
      expect(item.image.startsWith('/media/realizacje/')).toBe(true);
      expect(item.alt.length).toBeGreaterThan(20);
      for (const width of [480, 960]) {
        expect(
          existsSync(path.join(publicDir, `${item.image}-${width}.webp`)),
          `${item.code} ${width}`,
        ).toBe(true);
      }
    }
  });

  it('public web code loads no assets from the legacy Drakkar website', () => {
    const offenders = sourceFiles(path.join(webRoot, 'src')).filter((file) =>
      /https?:\/\/(www\.)?stolarnia-drakkar\.pl\/wp-content/.test(readFileSync(file, 'utf8')),
    );
    expect(offenders).toEqual([]);
  });
});

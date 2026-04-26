import fs from 'node:fs';
import path from 'node:path';

const VALID_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

export interface Photo {
  src: string;
  alt: string;
}

export function getPhotos(): Photo[] {
  const dir = path.join(process.cwd(), 'public', 'photography');
  if (!fs.existsSync(dir)) return [];

  const files = fs
    .readdirSync(dir)
    .filter((f) => !f.startsWith('.') && VALID_EXTS.has(path.extname(f).toLowerCase()))
    .sort();

  return files.map((f) => ({
    src: `/photography/${f}`,
    alt: path.basename(f, path.extname(f)).replace(/[-_]+/g, ' '),
  }));
}

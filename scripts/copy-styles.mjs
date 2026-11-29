/**
 * Кладёт CSS кита в статическую сборку витрины: `build/styles/`.
 *
 * Зачем: стили должны подключаться одной ссылкой без сборки —
 * https://babrs.github.io/ui/styles/index.css
 * Структура папок сохраняется, поэтому относительные @import внутри
 * index.css продолжают работать.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = path.join(ROOT, 'src/lib/css');
const TARGET = path.join(ROOT, 'build/styles');

if (!fs.existsSync(path.join(ROOT, 'build'))) {
	console.error('build/ не найден: сначала выполните vite build');
	process.exit(1);
}

fs.rmSync(TARGET, { recursive: true, force: true });
fs.cpSync(SOURCE, TARGET, { recursive: true });

console.log(`styles → ${path.relative(ROOT, TARGET)}/index.css`);

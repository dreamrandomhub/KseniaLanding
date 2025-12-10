// Скрипт для генерации noise.png
// Запустить: node scripts/generate-noise.js

import { createCanvas } from 'canvas';
import fs from 'fs';
import path from 'path';

const SIZE = 128;
const canvas = createCanvas(SIZE, SIZE);
const ctx = canvas.getContext('2d');

// Генерируем шум
const imageData = ctx.createImageData(SIZE, SIZE);
for (let i = 0; i < imageData.data.length; i += 4) {
    const value = Math.random() * 255;
    imageData.data[i] = value;     // R
    imageData.data[i + 1] = value; // G
    imageData.data[i + 2] = value; // B
    imageData.data[i + 3] = 255;   // A
}

ctx.putImageData(imageData, 0, 0);

// Сохраняем
const outputPath = path.join(process.cwd(), 'public', 'images', 'noise.png');
const buffer = canvas.toBuffer('image/png');
fs.writeFileSync(outputPath, buffer);

console.log(`✅ Noise texture saved to ${outputPath}`);

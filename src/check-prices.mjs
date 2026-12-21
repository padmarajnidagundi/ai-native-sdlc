// Checks that a price shown in several places on the homepage has one value.
// Usage: node src/check-prices.mjs [url-or-html-file]
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const HOMEPAGE = 'https://indiarealtime.com/';

// Each pattern captures the number a visitor sees in that place.
const card = (label) =>
  new RegExp(`<li><span>${label}</span><span class="ir-price">₹([\\d,.]+)`);
const service = (path, prefix = '₹') =>
  new RegExp(`class="svc svc-val" href="[^"]*/${path}/">(?:(?!</a>)[\\s\\S])*?svc-price">${prefix}([\\d,.]+)`);
const trending = (label) =>
  new RegExp(`class="tcell"(?:(?!</a>)[\\s\\S])*?${label}: ₹([\\d,.]+)`);

const PRICES = {
  petrol: { card: card('Petrol'), services: service('fuel-price'), trending: trending('Petrol') },
  diesel: { card: card('Diesel'), trending: trending('Diesel') },
  gold: { card: card('Gold \\(per gram\\)'), services: service('gold-price'), trending: trending('24K') },
  silver: { card: card('Silver, 999 \\(per gram\\)'), services: service('silver-price') },
  usd: { card: card('USD'), services: service('currency', '\\$1 = ₹') },
};

export function checkPrices(html) {
  const problems = [];
  for (const [price, places] of Object.entries(PRICES)) {
    const readings = {};
    for (const [place, pattern] of Object.entries(places)) {
      const value = Number(html.match(pattern)?.[1].replaceAll(',', ''));
      if (value > 0) readings[place] = value;
      else problems.push({ type: 'missing', price, place });
    }
    if (new Set(Object.values(readings)).size > 1) {
      problems.push({ type: 'conflict', price, readings });
    }
  }
  return problems;
}

async function load(source) {
  if (!/^https?:/.test(source)) return readFile(source, 'utf8');
  const response = await fetch(source, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.text();
}

async function main(source = HOMEPAGE) {
  let html;
  try {
    html = await load(source);
  } catch (error) {
    console.error(`Could not read ${source}: ${error.message}`);
    process.exitCode = 2;
    return;
  }
  const problems = checkPrices(html);
  for (const { type, price, place, readings } of problems) {
    console.log(
      type === 'missing'
        ? `MISSING   ${price}: no readable price in ${place}`
        : `CONFLICT  ${price}: ${Object.entries(readings).map(([p, v]) => `${p} ₹${v}`).join(', ')}`,
    );
  }
  if (problems.length) process.exitCode = 1;
  else console.log('OK  every repeated price agrees');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main(process.argv[2]);
}

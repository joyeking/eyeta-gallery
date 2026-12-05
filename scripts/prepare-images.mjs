import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const SRC = "D:\\Media\\download\\Work\\ET art";
const OUT = path.resolve("public");
const ART = path.join(OUT, "artworks");
const IMG = path.join(OUT, "images");
await fs.mkdir(ART, { recursive: true });
await fs.mkdir(IMG, { recursive: true });

const artworks = [
  ["entry-hero", "9.jpg", "Figures and Suns", "EYETA Collection"],
  ["entry-city", "0.jpg", "Addis Ababa", "EYETA Collection"],
  ["entry-procession", "8.jpg", "Procession", "EYETA Collection"],
  ["entry-celebration", "MEZGEBU TESEMA ARTS/image1.jpg", "Celebration", "Mezgebu Tesema"],
  ["modern-rock", "MEZGEBU TESEMA ARTS/image27.jpg", "The Rock", "Mezgebu Tesema"],
  ["modern-guardian", "MEZGEBU TESEMA ARTS/image28.jpg", "Guardian", "Mezgebu Tesema"],
  ["modern-stained", "Z/zerihun_yetmgeta-trivium-art-history.jpg", "Pillars of Light", "Zerihun Yetmgeta"],
  ["modern-light", "MEZGEBU TESEMA ARTS/image18.jpg", "Golden Drapery", "Mezgebu Tesema"],
  ["contemporary-vortex", "MEZGEBU TESEMA ARTS/image25.jpg", "Vortex", "Contemporary Collection"],
  ["contemporary-fragment", "MEZGEBU TESEMA ARTS/image20.jpg", "Fragment", "Contemporary Collection"],
  ["contemporary-ember", "MEZGEBU TESEMA ARTS/image5.jpg", "Ember", "Contemporary Collection"],
  ["contemporary-cathedral", "1 tewodros_bekele.jpg", "Blue Cathedral", "Tewodros Bekele"],
  ["story-streets", "6.jpg", "Addis Streets", "EYETA Collection"],
  ["story-rhythms", "aa.jpg", "Rhythms", "EYETA Collection"],
  ["story-market", "2.jpg", "Market Day", "EYETA Collection"],
  ["story-cityscape", "MEZGEBU TESEMA ARTS/image26.jpg", "Cityscape", "Mezgebu Tesema"],
];
const editorial = [
  ["hero-painting", "9.jpg"],
  ["addis-city", "6.jpg"],
  ["cubist-face", "aa.jpg"],
  ["about-woman", "3.jpg"],
  ["menu-rock", "MEZGEBU TESEMA ARTS/image33.jpg"],
  ["artist-mezgebu", "MEZGEBU TESEMA ARTS/image24.jpg"],
  ["artist-zerihun", "Z/zerihun-yetmgeta-1.jpg"],
  ["artist-julie", "julie-mehretu-art-exhibition-earth.webp"],
];

const artistWorks = [
  ["mezgebu-01", "MEZGEBU TESEMA ARTS/image34.jpg"],
  ["mezgebu-02", "MEZGEBU TESEMA ARTS/image39.jpg"],
  ["mezgebu-03", "MEZGEBU TESEMA ARTS/image21.jpg"],
  ["mezgebu-04", "MEZGEBU TESEMA ARTS/image10.jpg"],
  ["mezgebu-05", "MEZGEBU TESEMA ARTS/image43.jpg"],
  ["mezgebu-06", "MEZGEBU TESEMA ARTS/image9.jpg"],
  ["zerihun-01", "Z/zerihun-yetmgeta-1.jpg"],
  ["zerihun-02", "Z/1.jpg"],
  ["zerihun-03", "Z/the shield and the shadow.jpg"],
  ["zerihun-04", "Z/zerihun-yetmgeta-1975-0DN7X-570.jpg"],
];

const extraWorks = [
  ["extra-01", "02.jpg"],
  ["extra-02", "a.jpg"],
  ["extra-03", "MEZGEBU TESEMA ARTS/image11.jpg"],
  ["extra-04", "MEZGEBU TESEMA ARTS/image17.jpg"],
  ["extra-05", "4 tewodros_bekele.jpg"],
  ["extra-06", "MEZGEBU TESEMA ARTS/image22.jpg"],
  ["extra-07", "MEZGEBU TESEMA ARTS/image19.jpg"],
  ["extra-08", "MEZGEBU TESEMA ARTS/image7.jpg"],
  ["extra-09", "MEZGEBU TESEMA ARTS/image8.jpg"],
  ["extra-10", "MEZGEBU TESEMA ARTS/image23.jpg"],
  ["extra-11", "00.jpg"],
  ["extra-12", "et.jpg"],
  ["extra-13", "gkd2_5fbcb1a05c.png"],
  ["extra-14", "MEZGEBU TESEMA ARTS/image12.jpg"],
  ["extra-15", "MEZGEBU TESEMA ARTS/image35.jpg"],
  ["extra-16", "7.jpg"],
];

const finalWorks = [
  ["extra-17", "MEZGEBU TESEMA ARTS/image2.jpg"],
  ["extra-18", "MEZGEBU TESEMA ARTS/image3.jpg"],
  ["extra-19", "MEZGEBU TESEMA ARTS/image14.jpg"],
  ["extra-20", "MEZGEBU TESEMA ARTS/image29.jpg"],
  ["extra-21", "MEZGEBU TESEMA ARTS/image31.jpg"],
  ["extra-22", "MEZGEBU TESEMA ARTS/image32.jpg"],
];

const report = [];
for (const [name, rel, title, artist] of artworks) {
  const input = path.join(SRC, rel);
  const output = path.join(ART, name + ".webp");
  const meta = await sharp(input).metadata();
  await sharp(input).rotate().resize({ width: 2048, height: 2048, fit: "inside", withoutEnlargement: true }).webp({ quality: 88 }).toFile(output);
  const stat = await fs.stat(output);
  report.push({ name, source: rel, src: `${meta.width}x${meta.height}`, out: `${Math.round(stat.size / 1024)}KB`, title, artist });
}
for (const [name, rel] of editorial) {
  const input = path.join(SRC, rel);
  const output = path.join(IMG, name + ".webp");
  const meta = await sharp(input).metadata();
  await sharp(input).rotate().resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true }).webp({ quality: 86 }).toFile(output);
  report.push({ name, source: rel, src: `${meta.width}x${meta.height}`, out: "editorial" });
}
for (const [name, rel] of artistWorks) {
  const input = path.join(SRC, rel);
  const output = path.join(ART, name + ".webp");
  const meta = await sharp(input).metadata();
  await sharp(input).rotate().resize({ width: 2048, height: 2048, fit: "inside", withoutEnlargement: true }).webp({ quality: 88 }).toFile(output);
  report.push({ name, source: rel, src: meta.width + "x" + meta.height, out: "artist" });
}
for (const [name, rel] of extraWorks) {
  const input = path.join(SRC, rel);
  const output = path.join(ART, name + ".webp");
  const meta = await sharp(input).metadata();
  await sharp(input).rotate().resize({ width: 2048, height: 2048, fit: "inside", withoutEnlargement: true }).webp({ quality: 88 }).toFile(output);
  report.push({ name, source: rel, src: meta.width + "x" + meta.height, out: "extra" });
}
for (const [name, rel] of finalWorks) {
  const input = path.join(SRC, rel);
  const output = path.join(ART, name + ".webp");
  const meta = await sharp(input).metadata();
  await sharp(input).rotate().resize({ width: 2048, height: 2048, fit: "inside", withoutEnlargement: true }).webp({ quality: 88 }).toFile(output);
  report.push({ name, source: rel, src: meta.width + "x" + meta.height, out: "final" });
}
await sharp({ create: { width: 1600, height: 1200, channels: 3, background: "#1c1916" } }).webp({ quality: 80 }).toFile(path.join(ART, "placeholder.webp"));

const credits = ["# Image credits", "", "All images supplied by the user from `D:\\Media\\download\\Work\\ET art`.", "Original full-resolution files remain the source of truth; the WebP files in this folder are 2048px derivatives for the 3D scene.", "", "| File | Source | Title | Artist |", "|---|---|---|---|", ...report.filter(r => r.title).map(r => `| ${r.name}.webp | ${r.source} | ${r.title} | ${r.artist} |`)].join("\n");
await fs.writeFile(path.join(ART, "CREDITS.md"), credits);
console.log(JSON.stringify(report, null, 1));
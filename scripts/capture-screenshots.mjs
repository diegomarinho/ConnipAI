import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { execSync } from "node:child_process";

const outDir = "artifacts/screenshots";
await mkdir(outDir, { recursive: true });

const server = execSync("python3 -m http.server 4180 >/tmp/connip_visual_server.log 2>&1 & echo $!").toString().trim();

const browser = await chromium.launch();
const configs = [
  { name: "desktop-1920", width: 1920, height: 1080, url: "http://127.0.0.1:4180/" },
  { name: "qhd-2560", width: 2560, height: 1440, url: "http://127.0.0.1:4180/" },
  { name: "ultrawide-3440", width: 3440, height: 1440, url: "http://127.0.0.1:4180/" },
  { name: "4k-3840", width: 3840, height: 2160, url: "http://127.0.0.1:4180/" },
  { name: "mobile", width: 390, height: 844, url: "http://127.0.0.1:4180/?lang=es" }
];

for (const config of configs) {
  const page = await browser.newPage({ viewport: { width: config.width, height: config.height } });
  await page.goto(config.url, { waitUntil: "networkidle" });
  await page.screenshot({ path: `${outDir}/${config.name}.png`, fullPage: true });
  await page.close();
}

await browser.close();
execSync(`kill ${server}`);

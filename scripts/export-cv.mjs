// Run with the local app open: npm run cv:export -- http://127.0.0.1:3000
// The checked-in files also work on mobile and require no browser on the server.
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";

const url = new URL("/resume", process.argv[2] || "http://127.0.0.1:3000");
const browser = await chromium.launch({ channel: "chrome" });
const output = new URL("../public/cv/", import.meta.url);

async function render(locale) {
  const page = await browser.newPage();
  await page.addInitScript(lang => localStorage.setItem("locale", lang), locale);
  await page.goto(url.href);
  const article = page.locator(`.resume[data-changing=false] article[lang="${locale}"]`);
  await article.waitFor();
  const filename = await page.locator("a.cv-download").getAttribute("download");
  assert.equal(filename, `Tran-Van-Nguyen-CV-${locale.toUpperCase()}.pdf`);
  await page.emulateMedia({ media: "print" });
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await article.locator("img:visible, svg:visible").count(), 0);
  assert.equal(await article.locator(".cv-project-links a:visible").count(), 4);
  await article.evaluate(el => {
    document.title = el.querySelector("h1").textContent + " - " + el.querySelector(".cv-role").textContent;
  });
  const pdf = await page.pdf({
    format: "A4", preferCSSPageSize: true, displayHeaderFooter: false,
    printBackground: true, tagged: true, outline: true
  });
  await page.close();
  return { filename, pdf };
}

try {
  const files = [await render("vi"), await render("en")];
  await mkdir(output, { recursive: true });
  for (const { filename, pdf } of files) {
    await writeFile(new URL(filename, output), pdf);
    console.log(filename, pdf.length, "bytes");
  }
} finally {
  await browser.close();
}

const { chromium } = require("playwright"),
  sharp = require("sharp");
require('node:fs').mkdirSync('.preview',{recursive:true})
;(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true }),
    page = await browser.newPage();
  page.on("pageerror", (e) => console.log("ERROR", e.message));
  page.on("console", (e) => {
    if (e.type() === "error") console.log(e.text().slice(0, 140));
  });
  page.setDefaultTimeout(7000);
  const go = async (path) => {
    await page.goto((process.env.SITE || "http://127.0.0.1:3030") + path);
    await page.waitForTimeout(700);
  };
  try {
    await go("/");
    for (const width of [1440, 1280, 1920, 1024, 768, 390, 320]) {
      await page.setViewportSize({ width, height: width === 1440 ? 900 : 844 });
      await page.waitForTimeout(450);
      console.log(width, await page.evaluate(() => document.body.scrollWidth));
      if ([1440, 390, 768].includes(width))
        await sharp(await page.screenshot())
          .resize(Math.min(width, 820))
          .png()
          .toFile(".preview/" + width + ".png");
    }
    await go("/shop");
    console.log("shop", await page.locator(".card").count());
    await page.getByText("Filters", { exact: true }).first().click();
    await page.locator("aside select").first().selectOption("Flowers");
    await page.locator("aside button").first().click();
    console.log("flowers", await page.locator(".card").count());
    await page.locator(".card [aria-label=Wishlist]").first().click();
    await page.locator(".card .dark").first().click();
    await page.locator("dialog input").fill("GREEN20");
    await page.getByText("Apply", { exact: true }).click();
    await page.reload();
    await page.waitForTimeout(700);
    console.log(await page.evaluate(() => localStorage.getItem("bloom-v1")));
    await go("/checkout");
    const submit = () => page.locator("main form .btn").click();
    await submit();
    console.log("invalid", await page.locator("strong").allTextContents());
    for (let fields of [
      ["Test User", "test@example.com", "9876543210"],
      ["Demo Street", "Mumbai", "MH", "400001"],
    ]) {
      for (let i = 0; i < fields.length; i++)
        await page.locator("main input").nth(i).fill(fields[i]);
      await submit();
    }
    await submit();
    await submit();
    await submit();
    await page.waitForURL("**/confirmation");
    await page.waitForTimeout(900);
    console.log(await page.locator("main").innerText());
  } finally {
    await browser.close();
  }
})();

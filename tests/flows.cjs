const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" }),
    page = await browser.newPage({
      baseURL: process.env.SITE || "http://127.0.0.1:3030",
    });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(6000);
  async function go(url) {
    await page.goto(url);
    await page.waitForTimeout(450);
  }
  const click = (x) => page.getByText(x, { exact: true }).first().click();
  const button = (x) =>
    page.getByRole("button", { name: x, exact: true }).first().click();
  const state = () =>
    page.evaluate(() => JSON.parse(localStorage.getItem("bloom-v1")).state);
  try {
    await go("/");
    await button("Next slide");
    await click("Blush Romance Bouquet");
    await button("Close");
    await button("Search");
    await page.locator("dialog input").fill("Monstera");
    await page.locator("dialog input").press("Enter");
    await page.waitForURL("**/search?q=Monstera");
    await click("Monstera Deliciosa");
    await page.waitForURL("**/product/monstera-deliciosa");
    await button("Increase");
    await click("Add to bag");
    await page.locator("dialog input").fill("BLOOM10");
    await click("Apply");
    assert.equal((await state()).coupon, "BLOOM10");
    assert.equal((await state()).bag[0].q, 2);
    console.log("hero, search, details, quantity, coupon OK");
    await button("Close");
    await go("/cart");
    await button("Remove");
    assert.equal((await state()).bag.length, 0);
    await go("/bouquet-builder");
    await button("Increase");
    await click("Add bouquet to bag");
    assert.equal((await state()).bag[0].parts[0], 1);
    console.log("remove and bouquet OK");
    await go("/quiz");
    for (let x of [
      "Bedroom",
      "Bright indirect",
      "Beginner",
      "Occasionally",
      "No",
      "Any budget",
    ])
      await click(x);
    await page.locator(".card").first().waitFor();
    await go("/gift-finder");
    for (let x of ["Birthday", "Friend", "Any budget", "Flowers"])
      await click(x);
    await page.locator(".card").first().waitFor();
    console.log("finders OK");
    await page.setViewportSize({ width: 320, height: 710 });
    for (let path of [
      "/",
      "/shop",
      "/wishlist",
      "/bouquet-builder",
      "/product/monstera-deliciosa",
      "/cart",
      "/checkout",
      "/collections",
      "/journal",
      "/profile",
      "/quiz",
      "/plant-care",
    ]) {
      await go(path);
      const w = await page.evaluate(() => document.body.scrollWidth);
      if (w > 320) errors.push(path + " overflow " + w);
    }
    console.log("mobile widths tested", errors);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})();

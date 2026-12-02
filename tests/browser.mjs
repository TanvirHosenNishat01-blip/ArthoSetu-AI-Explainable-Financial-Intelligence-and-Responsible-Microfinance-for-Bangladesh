import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir, copyFile } from "node:fs/promises";

const browser = await chromium.launch(
  process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : {},
);
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
const base = process.env.PREVIEW_URL || "http://127.0.0.1:4173";
const issues = [];
page.on("pageerror", (e) => issues.push(e.message));
page.on("console", (m) => {
  if (m.type() === "error") issues.push(m.text());
});
page.on("response", (r) => {
  if (r.status() >= 400) issues.push(r.url());
});
const routes = [
  "home",
  "borrower",
  "ledger",
  "passport",
  "loan",
  "institution",
];
const titles = [
  "Financial Confidence",
  "Borrower Dashboard",
  "Smart Financial Ledger",
  "Financial Passport",
  "Loan Affordability",
  "Institution Dashboard",
];
const bnTitles = [
  "আর্থিক আত্মবিশ্বাস",
  "ঋণগ্রহীতার ড্যাশবোর্ড",
  "ডিজিটাল হালখাতা",
  "আর্থিক প্রোফাইল",
  "কিস্তি বহনের সামর্থ্য",
  "প্রতিষ্ঠানের ড্যাশবোর্ড",
];
async function route(id) {
  await page.goto(base + "/#" + id);
  await page.locator("h1").waitFor();
}
async function clickLink(label, hash) {
  await page.getByRole("link", { name: label, exact: true }).first().click();
  await page.waitForURL("**/#" + hash);
}
async function shot(name) {
  await page.screenshot({
    path: "screenshots/" + name + ".png",
    animations: "disabled",
  });
}
try {
  await mkdir("screenshots/pitch-deck", { recursive: true });
  await route("home");
  await page.keyboard.press("Tab");
  assert.equal(await page.locator(":focus").textContent(), "Skip to content");
  await page.keyboard.press("Enter");
  assert.equal(await page.locator(":focus").getAttribute("id"), "main");
  for (const [label, hash] of [
    ["How It Works", "how"],
    ["Features", "features"],
    ["Social Impact", "impact"],
    ["About", "about"],
    ["Home", "home"],
  ])
    await clickLink(label, hash);
  await clickLink("Explore Borrower Demo", "borrower");
  for (const [action, id] of [
    ["View Ledger", "ledger"],
    ["Open Financial Passport", "passport"],
    ["Explore Loan Affordability", "loan"],
  ]) {
    await clickLink(action, id);
    await clickLink("Borrower Dashboard", "borrower");
  }
  await route("home");
  await clickLink("Explore Demo", "borrower");
  await route("home");
  await clickLink("Explore Institution Demo", "institution");
  await page.getByText("Open case details").click();
  assert.match(await page.locator("dialog").innerText(), /4,458/);
  await page.keyboard.press("Escape");
  assert.equal(await page.getByRole("dialog").count(), 0);
  await route("ledger");
  await page.locator("select").selectOption("income");
  assert.equal(await page.locator("tbody tr").count(), 2);
  await page.locator("select").selectOption("expenses");
  assert.equal(await page.locator("tbody tr").count(), 3);
  await page.getByText("Add Transaction").click();
  assert.match(
    await page.locator("dialog").innerText(),
    /Records are not saved/,
  );
  await page.locator("dialog button").last().click();
  await route("passport");
  await page.getByText("Preview revocation").click();
  assert.equal(await page.getByRole("status").innerText(), "Consent withdrawn");
  await page.getByText("Restore preview consent").click();
  for (const bn of [false, true]) {
    if (bn)
      await page.getByRole("button", { name: "বাংলা", exact: true }).click();
    for (const width of [320, 375, 430, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: width < 500 ? 850 : 960 });
      for (const [i, id] of routes.entries()) {
        await route(id);
        assert.ok(
          (await page.locator("h1").innerText()).includes(
            (bn ? bnTitles : titles)[i],
          ),
          id,
        );
        assert.equal(
          await page.locator("html").getAttribute("lang"),
          bn ? "bn" : "en",
        );
        assert.match(
          await page.locator(".notice").innerText(),
          bn ? /কাল্পনিক/ : /Demonstration data only/,
        );
        assert.ok(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          id + " overflow at " + width,
        );
        if (width === 1440 && !bn)
          await shot(id === "loan" ? "loan-normal" : id);
        if (width === 375 && !bn && id === "borrower")
          await shot("mobile-borrower");
        if (width === 1440 && bn && id === "passport")
          await shot("bangla-passport");
        if (id === "loan") {
          await page
            .getByRole("button", {
              name: bn ? "আয় ১৫% কমলে" : "Revenue down 15%",
            })
            .click();
          assert.match(
            await page.locator(".outcome").innerText(),
            bn ? /৪,৪৫৮/ : /4,458/,
          );
          if (width === 1440 && !bn) await shot("loan-stress");
        }
      }
    }
  }
  await page.setViewportSize({ width: 320, height: 800 });
  await route("home");
  await page.getByRole("button", { name: "মেনু" }).click();
  await clickLink("সুবিধাসমূহ", "features");
  await page.getByRole("button", { name: "English", exact: true }).click();
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  assert.deepEqual(issues, []);
  for (const name of ["borrower", "passport", "loan-stress"])
    await copyFile(
      "screenshots/" + name + ".png",
      "screenshots/pitch-deck/" + name + ".png",
    );
  console.log(
    "84 route/language/width checks passed. Navigation, keyboard entry, filters, dialogs, consent and scenarios passed. Nine screenshots captured.",
  );
} finally {
  await browser.close();
}

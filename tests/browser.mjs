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
  ]) {
    await clickLink(label, hash);
  }

  // Capture Bangladesh problem & evidence section on desktop
  await route("home");
  await page.evaluate(() => {
    const el = document.getElementById("evidence");
    if (el) window.scrollTo(0, el.offsetTop - 74);
  });
  await shot("home-evidence");
  await page.evaluate(() => window.scrollTo(0, 0));

  // Verify guided demo & borrower actions
  await clickLink("Explore Borrower Demo", "borrower");
  for (const [action, id] of [
    ["View Ledger", "ledger"],
    ["Open Financial Passport", "passport"],
    ["Explore Loan Affordability", "loan"],
  ]) {
    await clickLink(action, id);
    await clickLink("Borrower Dashboard", "borrower");
  }

  // Verify Digital Passbook receipt preview & Smart Repayment Reminder switcher on Borrower Dashboard
  await page.getByRole("button", { name: "Receipt" }).first().click();
  assert.match(await page.locator("dialog").innerText(), /RC-204-20/);
  await page.keyboard.press("Escape");
  assert.equal(await page.getByRole("dialog").count(), 0);
  await page.getByRole("tab", { name: "Missed" }).click();
  assert.match(
    await page.getByRole("tabpanel").innerText(),
    /Missed installment preview/,
  );

  // Verify guided Next link from borrower -> ledger
  await page.locator(".guidedNav a.primary").click();
  await page.waitForURL("**/#ledger");

  // Verify ledger filter, search, empty state, detail modal, and add modal
  await page.locator("select").selectOption("income");
  assert.equal(await page.locator("tbody tr").count(), 2);
  await page.locator("select").selectOption("expenses");
  assert.equal(await page.locator("tbody tr").count(), 4);
  await page.locator("select").selectOption("all");
  await page.locator('input[type="search"]').fill("zzz-no-match");
  assert.equal(await page.locator(".emptyState").count(), 1);
  await page.getByRole("button", { name: "Reset filters" }).click();
  assert.equal(await page.locator("tbody tr").count(), 6);
  await page.locator("tbody tr button").first().click();
  assert.match(await page.locator("dialog").innerText(), /Shop sales/);
  await page.keyboard.press("Escape");
  assert.equal(await page.getByRole("dialog").count(), 0);
  await page.getByText("Add Transaction").click();
  assert.match(
    await page.locator("dialog").innerText(),
    /Records are not saved/,
  );
  await page.locator("dialog button").last().click();

  // Verify passport consent toggle
  await route("passport");
  await page.getByText("Preview revocation").click();
  assert.equal(await page.getByRole("status").innerText(), "Consent withdrawn");
  await page.getByText("Restore preview consent").click();
  assert.equal(await page.getByRole("status").innerText(), "Active consent");

  // Verify Institution Dashboard & case review modals
  await route("home");
  await clickLink("Explore Demo", "borrower");
  await route("home");
  await clickLink("Explore Institution Demo", "institution");
  await page.getByText("Open case details").click();
  assert.match(await page.locator("dialog").innerText(), /4,458/);
  await page.keyboard.press("Escape");
  assert.equal(await page.getByRole("dialog").count(), 0);
  await page.locator("tbody tr").nth(1).getByRole("button").click();
  assert.match(await page.locator("dialog").innerText(), /AS-108/);
  await page.keyboard.press("Escape");

  // Responsive + bilingual audit across all 8 viewports & 6 routes
  const widths = [320, 375, 430, 768, 1024, 1366, 1440, 1920];
  for (const bn of [false, true]) {
    if (bn) {
      await page.getByRole("button", { name: "বাংলা", exact: true }).click();
    }
    for (const width of widths) {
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
          id + " overflow at " + width + (bn ? " (bn)" : " (en)"),
        );
        if (width === 1440 && !bn) {
          await shot(id === "loan" ? "loan-normal" : id);
        }
        if (width === 375 && !bn && id === "borrower") {
          await shot("mobile-borrower");
        }
        if (width === 1440 && bn && id === "passport") {
          await shot("bangla-passport");
        }
        if (id === "loan") {
          await page
            .getByRole("button", {
              name: bn ? "আয় ১৫% কমলে" : "Revenue down 15%",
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

  // Mobile menu check in Bangla at 320px
  await page.setViewportSize({ width: 320, height: 800 });
  await route("home");
  await page.getByRole("button", { name: "মেনু" }).click();
  await clickLink("সুবিধাসমূহ", "features");
  await page.getByRole("button", { name: "English", exact: true }).click();
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  assert.deepEqual(issues, []);

  for (const name of ["borrower", "passport", "loan-stress"]) {
    await copyFile(
      "screenshots/" + name + ".png",
      "screenshots/pitch-deck/" + name + ".png",
    );
  }
  console.log(
    "96 route/language/width checks passed. Navigation, guided walkthrough, search, filters, dialogs, consent, and scenarios passed. Ten screenshots captured.",
  );
} finally {
  await browser.close();
}

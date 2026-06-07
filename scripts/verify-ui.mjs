import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require(
  "C:/Users/asus/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/.pnpm/playwright@1.60.0/node_modules/playwright",
);

const URL = "http://127.0.0.1:5173";

const browser = await chromium.launch({
  executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  headless: true,
});

const checks = [];

async function navigate(page, viewport, label) {
  if (viewport.width <= 980) {
    await page.locator(".mobile-menu").click();
  }

  await page.locator(".main-nav").getByRole("button", { name: label }).click();
}

async function checkViewport(name, viewport) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  const consoleErrors = [];

  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push(message.text());
    }
  });
  page.on("pageerror", (error) => consoleErrors.push(error.message));

  await page.goto(URL, { waitUntil: "networkidle" });

  const initial = await page.evaluate(() => ({
    title: document.querySelector("h1")?.textContent?.trim(),
    modalOpen: Boolean(document.querySelector(".modal-layer")),
    overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    hasHeroImage: getComputedStyle(document.querySelector(".hero-backdrop")).backgroundImage.includes("usta-pro-hero.png"),
  }));

  await page.locator(".auth-form input[type='text']").fill("Test Mijoz");
  await page.locator(".auth-form input[type='tel']").fill("+998 90 000 00 00");
  await page.getByRole("button", { name: "Profilni saqlash" }).click();
  await page.getByText("Profil saqlandi").waitFor({ timeout: 5000 });

  await navigate(page, viewport, "Xizmatlar");
  const serviceCards = await page.locator(".service-card").count();

  await navigate(page, viewport, "Ustalar");
  await page.getByRole("tab", { name: "Elektrik" }).click();
  await page.getByPlaceholder("Usta, xizmat yoki ish turi").fill("Jasur");
  const filtered = await page.locator(".master-card").count();

  await page.locator(".master-card").first().getByLabel("5 yulduz berish").click();
  await page.getByText("5 yulduzli baho saqlandi").waitFor({ timeout: 5000 });

  await page.getByRole("button", { name: "Chat" }).first().click();
  await page.getByPlaceholder("Xabar yozing...").fill("Bugun kechki payt rozetkani ko'rib bera olasizmi?");
  await page.getByLabel("Xabar yuborish").click();
  await page.getByText("Xabar usta chatida saqlandi").waitFor({ timeout: 5000 });
  await page.locator(".drawer-head .icon-button").click();

  await navigate(page, viewport, "Buyurtma");
  await page.locator(".phone-form textarea").fill("Oshxonadagi kran oqyapti, bugun kechki payt kerak");
  await page.getByRole("button", { name: "Ustalardan javob olish" }).click();
  await page.getByText("Buyurtma ustalarga yuborildi").waitFor({ timeout: 5000 });

  const offerCountForAnimation = await page.locator(".offer-card").count();
  if (offerCountForAnimation > 0) {
    await page.locator(".offer-card").last().scrollIntoViewIfNeeded();
    await page.waitForTimeout(900);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(350);
  }
  await page.locator(".toast").waitFor({ state: "hidden", timeout: 5000 }).catch(() => {});

  await page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });

  const final = await page.evaluate(() => ({
    activeTitle: document.querySelector(".page-heading h1")?.textContent?.trim(),
    offerCards: document.querySelectorAll(".offer-card").length,
    requestPills: document.querySelectorAll(".request-pill").length,
    chatMessages: document.querySelectorAll(".message").length,
    operatorText: document.body.innerText.toLowerCase().includes("operator"),
    overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    height: document.documentElement.scrollHeight,
    persistedProfile: JSON.parse(localStorage.getItem("usta-pro.profile") || "{}").name,
    persistedRequests: JSON.parse(localStorage.getItem("usta-pro.requests") || "[]").length,
    persistedMessages: Object.keys(JSON.parse(localStorage.getItem("usta-pro.messages") || "{}")).length,
  }));

  checks.push({
    name,
    viewport,
    ...initial,
    ...final,
    serviceCards,
    filtered,
    consoleErrors,
  });

  await context.close();
}

await checkViewport("desktop", { width: 1440, height: 1100 });
await checkViewport("mobile", { width: 390, height: 844 });
await browser.close();

const failed = checks.filter(
  (check) =>
    check.consoleErrors.length ||
    check.overflow ||
    check.serviceCards < 6 ||
    check.filtered !== 1 ||
    check.offerCards < 1 ||
    check.requestPills < 1 ||
    check.persistedRequests < 1 ||
    check.persistedMessages < 1 ||
    !check.persistedProfile ||
    !check.hasHeroImage ||
    check.operatorText,
);

console.log(JSON.stringify(checks, null, 2));

if (failed.length) {
  process.exitCode = 1;
}

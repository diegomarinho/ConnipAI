import { test, expect } from "@playwright/test";

test("hero CTA visible", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#main-content")).toBeVisible();
  await expect(page.locator("[data-i18n='hero.ctaPrimary']")).toBeVisible();
});

test("calendar modal opens and closes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Book Demo|Agendar ahora|Agendar agora/ }).click();
  await expect(page.locator("#calendar-modal")).toHaveClass(/open/);
  await page.getByRole("button", { name: "Close" }).click();
  await expect(page.locator("#calendar-modal")).not.toHaveClass(/open/);
});

test("cta panel has scheduling button", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: /Schedule Briefing/ })).toBeVisible();
});

test("query params render smoke routes", async ({ page }) => {
  await page.goto("/?lang=pt-BR&segment=cto&ab=value&lite=1");
  await expect(page.locator("body")).toBeVisible();
});

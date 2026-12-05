import { expect, test } from "@playwright/test";
test("explore projects, follow section navigation and retain theme", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /Dias.*Sabit/ }),
  ).toBeVisible();
  for (const name of [
    "Selected work.",
    "About me.",
    "Technical skills.",
    "Learning goals.",
    "Working with AI.",
    "Let’s work together.",
  ])
    await expect(page.getByRole("heading", { name, exact: true })).toHaveCount(
      1,
    );
  await page.getByRole("link", { name: "View projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
  await page.getByRole("button", { name: "Show all 11 projects" }).click();
  await expect(page.locator("article")).toHaveCount(11);
  await page.getByRole("button", { name: "Python", exact: true }).click();
  await expect(page.locator("article")).toHaveCount(2);
  await expect(
    page.getByRole("link", { name: "Personal Finance Tracker repository" }),
  ).toHaveAttribute(
    "href",
    "https://github.com/Nurlan-byte/personal-finance-tracker",
  );
  if (isMobile)
    await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Learning goals" })
    .click();
  await expect(page).toHaveURL(/#learning$/);
  const prev = await page.locator("html").getAttribute("data-theme");
  await page.getByRole("button", { name: "Switch color theme" }).click();
  const changed = await page.locator("html").getAttribute("data-theme");
  expect(changed).not.toBe(prev);
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", changed!);
  await expect(
    page.getByRole("link", { name: /^Email$|^Telegram$|^LinkedIn$/ }),
  ).toHaveCount(0);
});

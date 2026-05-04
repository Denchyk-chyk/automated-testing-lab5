import { jest } from "@jest/globals";
import puppeteer from "puppeteer";

jest.setTimeout(120000);

describe("YouTube UI Testing", () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await puppeteer.launch({
      headless: "new",
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-blink-features=AutomationControlled",
      ],
    });
    page = await browser.newPage();
    await page.setUserAgent(
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
    );
  });

  afterAll(async () => {
    await browser.close();
  });

  it("Test 1", async () => {
    await page.goto("https://www.youtube.com/", { waitUntil: "networkidle2" });
    const title = await page.title();
    expect(title).toContain("YouTube");
  });

  it("Test 2", async () => {
    await page.goto("https://www.youtube.com/", { waitUntil: "networkidle2" });
    const searchInput = 'input[name="search_query"]';
    await page.waitForSelector(searchInput);
    await page.type(searchInput, "Rick Astley");
    await page.keyboard.press("Enter");
    await page.waitForSelector("#video-title");
    const result = await page.$eval("#video-title", (el) => el.innerText);
    expect(result.toLowerCase()).toContain("rick");
  });

  it("Test 3", async () => {
    await page.goto("https://www.youtube.com/feed/trending", {
      waitUntil: "networkidle2",
    });
    expect(page.url()).toContain("trending");
  });

  it("Test 4", async () => {
    await page.goto("https://www.youtube.com/", { waitUntil: "networkidle2" });
    const logo = "ytd-topbar-logo-renderer#logo";
    await page.waitForSelector(logo);
    const isVisible = await page.$eval(logo, (el) => el.offsetHeight > 0);
    expect(isVisible).toBe(true);
  });

  it("Test 5", async () => {
    await page.goto("https://www.youtube.com/", { waitUntil: "networkidle2" });
    const guideButton = "#guide-button";
    await page.waitForSelector(guideButton);
    await page.click(guideButton);
    const sideMenu = "tp-yt-app-drawer#guide";
    await page.waitForSelector(sideMenu);
    expect(sideMenu).toBeDefined();
  });
});

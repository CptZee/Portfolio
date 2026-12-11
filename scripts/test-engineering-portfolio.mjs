import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = process.env.PORTFOLIO_TEST_ORIGIN || "http://localhost:3000";
const browser = await chromium.launch({ headless: true });
try {
    for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 1000 }]) {
        const page = await browser.newPage({ viewport, reducedMotion: "reduce" });
        const errors = [];
        page.on("pageerror", error => errors.push(error.message));

        assert.equal((await page.goto(origin)).status(), 200);
        await page.getByRole("heading", { name: "Engineering Practices" }).waitFor();
        assert.deepEqual(
            await page.locator("main [id]").evaluateAll(elements => elements.map(element => element.id)
                .filter(id => ["projects", "experience", "engineering", "services"].includes(id))),
            ["projects", "experience", "engineering", "services"],
        );
        await page.getByRole("heading", { name: "Fallen Tear: The Ascension", exact: true }).waitFor();
        await page.getByRole("heading", { name: "Heartfleet", exact: true }).waitFor();
        assert.deepEqual(await page.locator("#projects h3").allTextContents(),
            ["Fallen Tear: The Ascension", "Seller's Notebook", "Heartfleet"]);
        assert.equal(await page.locator("main h1").count(), 1);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));

        await page.goto(new URL("/projects", origin).href);
        const count = page.locator("main [role=status]").filter({ hasText: /\d+ projects?/ });
        await count.first().waitFor();
        assert.equal(await count.count(), 1);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));

        await page.goto(new URL("/projects/fallen-tear?tab=technical", origin).href);
        await page.getByRole("heading", { name: "Fallen Tear: The Ascension", exact: true }).waitFor();
        assert.equal(await page.getByRole("tab", { name: "Technical Overview" }).count(), 0);
        await page.getByRole("tab", { name: "Description", selected: true }).waitFor();

        for (const id of ["sellers-notebook", "heartfleet"]) {
            const path = `/projects/${id}`;
            await page.goto(new URL(`${path}?tab=technical`, origin).href);
            const choices = page.getByRole("region", { name: "Technology choices" });
            await choices.waitFor();
            const technology = choices.getByRole("combobox", { name: "Choose a technology" });
            await technology.selectOption({ label: "React" });
            await choices.getByRole("heading", { name: "React", exact: true }).waitFor();
            assert.equal(await technology.getByRole("option", { name: /case study/i }).count(), 0);
            assert.equal(await page.getByRole("heading", { name: /case study/i }).count(), 0);
            await page.getByText("Technical architecture", { exact: true }).waitFor();
            await page.getByRole("heading", { name: "Technical evidence" }).waitFor();
            assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), `https://ajmission.dev${path}`);
            assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
        }

        assert.deepEqual(errors, []);
        await page.close();
        console.log(`PASS ${viewport.width}px: homepage order, single project feed, technology choices, canonical tags and no horizontal overflow.`);
    }
} finally {
    await browser.close();
}

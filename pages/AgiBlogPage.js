const { expect } = require('@playwright/test');

class AgiBlogPage {

    constructor(page) {
        this.page = page;
        this.searchButton = page.locator('a.slide-search.astra-search-icon[aria-label="Search button"][role="button"]');
        this.searchInput = page.locator('#search-field').last();
        this.searchResults = page.locator('main article');
        this.emptyMessage = page.locator('main#main section.no-results.not-found p');
    }

    async navigate() {
        await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    }

    async openSearch() {
        await this.searchButton.click();
        try {
            await expect(this.searchInput).toBeVisible({ timeout: 4000 });
        } catch {
            await this.searchButton.click();
            await expect(this.searchInput).toBeVisible({ timeout: 10000 });
        }
    }

    async search(term) {
        await expect(this.searchInput).toBeVisible();
        await this.searchInput.fill(term);
        await this.searchInput.press('Enter');

        await Promise.race([
            this.searchResults.first().waitFor({ state: 'visible', timeout: 10000 }),
            this.emptyMessage.waitFor({ state: 'visible', timeout: 10000 }),
        ]);
    }
}

module.exports = { AgiBlogPage };
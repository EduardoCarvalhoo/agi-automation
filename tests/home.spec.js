const { test, expect } = require('@playwright/test');
const { AgiBlogPage } = require('../pages/AgiBlogPage');

test.describe('Agi Blog - Search Functionality', () => {
    let agiBlogPage;

    test.beforeEach(async ({ page }) => {
        agiBlogPage = new AgiBlogPage(page);
        await agiBlogPage.navigate();
    });

    test('Cenário 1: Busca com resultado', async ({ page }) => {
        const validTerm = 'Pix';

        await test.step('Abrir busca e pesquisar com termo válido', async () => {
            await agiBlogPage.openSearch();
            await agiBlogPage.search(validTerm);
        });

        await test.step('Validar que existem resultados visíveis', async () => {
            await expect(agiBlogPage.searchResults.first()).toBeVisible();
        });
    });

    test('Cenário 2: Busca sem resultado', async ({ page }) => {
        const invalidTerm = 'Como conseguir cartão de crédito na agi bank';

        await test.step('Abrir busca e pesquisar termo inexistente', async () => {
            await agiBlogPage.openSearch();
            await agiBlogPage.search(invalidTerm);
        });

        await test.step('Validar mensagem de vazio e ausência de resultados', async () => {
            await expect(agiBlogPage.emptyMessage).toBeVisible();
            await expect(agiBlogPage.emptyMessage).toContainText(
                'Lamentamos, mas nada foi encontrado para sua pesquisa, tente novamente com outras palavras.'
            );

            await expect(agiBlogPage.searchResults).toHaveCount(0);
            await expect(agiBlogPage.emptyMessage).toBeVisible();
        });
    });
});

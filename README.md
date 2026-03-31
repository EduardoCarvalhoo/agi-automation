# 🔎 Automação de Testes - Busca Blog Agibank

Projeto de automação de testes end-to-end (E2E) para validar a funcionalidade de **busca (ícone de lupa)** no site **Agi Blog**: <https://blog.agibank.com.br/>

***

## 📌 Descrição

Este projeto tem como objetivo garantir a qualidade da experiência de busca de artigos no **Agi Blog**, automatizando cenários críticos do usuário:

- Abertura do componente de busca (lupa)
- Pesquisa por um termo válido e validação de retorno de artigos
- Pesquisa por um termo inválido e validação da mensagem de “nenhum resultado”

Tecnologias utilizadas:

- **Node.js + JavaScript**
- **Playwright**
- Arquitetura **Page Object Model (POM)**, separando ações do page object e validações nos testes

***

## ✅ Cenários Automatizados

Os testes cobrem, no mínimo, os seguintes cenários:

1. **Busca com resultados válidos**
   - Dado que o usuário abre a busca e pesquisa por um termo existente (ex.: `Pix`)
   - Então o sistema deve retornar **um ou mais artigos**
   - E pelo menos um resultado deve conter o termo pesquisado
2. **Busca sem resultados**
   - Dado que o usuário pesquisa por um termo inexistente (ex.: `Como conseguir cartão de crédito na agi bank`)
   - Então o sistema deve exibir a mensagem de **nenhum resultado**
   - E não deve haver artigos visíveis nos resultados

***

## 🧰 Tecnologias Utilizadas

- **Node.js**
- **Playwright**
- **JavaScript**

***

## 📋 Pré-requisitos

### 1) Node.js

Instale o **Node.js (LTS)** pelo site oficial:

- <https://nodejs.org/>

O `npm` já vem instalado junto com o Node.js.

### 2) Playwright

O Playwright será instalado como dependência do projeto. Após instalar as dependências, instale também os navegadores necessários.

***

## 🧩 Instalação do Projeto

1. Clone o repositório:

```bash
git clone <https://github.com/EduardoCarvalhoo/agi-automation.git>
cd agi-automation
```

1. Instale as dependências:

```bash
npm install
```

1. Instale os browsers do Playwright:

```bash
npx playwright install
```

***

## 🗂 Estrutura do Projeto

Estrutura principal:

```text
.
├─ pages/
│  └─ AgiBlogPage.js          # Page Object (locators + ações)
├─ tests/
│  └─ home.spec.js            # Testes (regras + expects)
├─ playwright.config.js       # Configuração (baseURL, reporter, etc.)
├─ playwright-report/         # Relatório HTML (gerado após execução)
├─ test-results/              # Evidências (traces, artefatos)
├─ package.json
└─ package-lock.json
```

Pontos importantes:

- `pages/`: classes de Page Object, com **locators** e **ações** (ex.: navegar, clicar, preencher).
- `tests/`: onde ficam os testes com o Playwright Test (contém **expect** e regras do cenário).
- `playwright.config.js`: define `baseURL`, `reporter`, traces e parâmetros de execução.
- `playwright-report/`: relatório HTML gerado automaticamente.

***

## ▶️ Como Executar os Testes

### Rodar todos os testes

```bash
npm test
```

### Rodar em modo headed (com navegador visível)

```bash
npx playwright test --headed
```

### Rodar com UI do Playwright (modo interativo)

```bash
npm run test:ui
```

### Abrir relatório

```bash
npm run test:report
```

***

## 📊 Relatórios

Este projeto utiliza o **Playwright HTML Report**.

- Pasta padrão do relatório: `playwright-report/`
- Para abrir o relatório localmente:

```bash
npx playwright show-report
```

Além disso, quando habilitado na configuração, o Playwright pode gerar:

- **Trace** em falhas/retries (útil para investigar flakiness)
- **Screenshots** apenas em falhas
- **Vídeos** apenas em falhas

***

## 🧠 Boas Práticas Aplicadas

### 🧱 Page Object Model (POM)

- O Page Object (`AgiBlogPage`) contém **apenas**:
  - Locators (ex.: `searchButton`, `searchInput`)
  - Métodos de ação (ex.: `navigate()`, `openSearch()`, `search(term)`)
- Os testes (`home.spec.js`) contêm:
  - Todos os `expect` (validações)
  - Regras de negócio do cenário

### 🧭 Separação entre ações e validações

- Mantém o POM simples e escalável
- Evita acoplamento de validações dentro do Page Object

### 🧷 Locators estáveis e legíveis

- Os locators são centralizados no POM para reduzir duplicação

### ⏱ Auto-wait do Playwright e redução de flakiness

Como o site é dinâmico:

- Evitamos `waits` artificiais (`waitForTimeout`)
- Priorizamos `locator.click()`, `locator.fill()` e `locator.waitFor()`
- Ações que dependem de UI dinâmica aguardam o estado mínimo necessário (ex.: input de busca visível antes de preencher)

***

## 🤖 Execução em CI (opcional)

Uma abordagem recomendada é usar **GitHub Actions** para executar os testes automaticamente a cada push/pull request.

Exemplo de workflow (`.github/workflows/e2e.yml`):

```yaml
name: e2e

on:
  push:
  pull_request:

jobs:
  playwright:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 'lts/*'

      - name: Install dependencies
        run: npm ci

      - name: Install Playwright browsers
        run: npx playwright install --with-deps

      - name: Run tests
        run: npm test

      - name: Upload HTML report
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: playwright-report/
```

***
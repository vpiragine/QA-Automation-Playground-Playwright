# QA Automation Playground · Playwright

![Playwright Tests](https://github.com/vpiragine/QA-Automation-Playground-
Playwright/actions/workflows/playwright.yml/badge.svg)

Proyecto de automatización de pruebas E2E y de API con Playwright y
TypeScript, organizado con Page Object Model y fixtures, y ejecutado
en GitHub Actions en cada Pull Request.
## Qué se prueba
- SauceDemo: login, carrito, checkout y prueba visual.
- The Internet (Herokuapp): contenido dinámico, iframes, alerts y subida de archivos.
- DemoQA: tablas dinámicas.
- Demo de Playwright: mocking de red y diseño responsive (desktop y móvil).
- Automation Exercise: pruebas de API.
## Instalación
```bash
git clone https://github.com/vpiragine/QA-Automation-Playground-Playwright.git
cd QA-Automation-Playground-Playwright
npm install
npx playwright install
cp .env.example .env
```
Después, rellena `.env` con las credenciales de prueba de SauceDemo.
## Ejecutar los tests
```bash
npm test # todos los proyectos
npm run test:smoke # solo los tests marcados con @smoke
npm run test:ci # lo mismo que ejecuta GitHub Actions
npm run report # abre el último informe HTML
```
## Estructura
```
config/urls.ts URLs de los sitios bajo prueba
tests/page-fixtures.ts fixtures que crean los Page Objects
tests/auth.setup.ts login una vez y guarda la sesión
tests/com.saucedemo.* Page Objects y tests de SauceDemo
tests/com.herokuapp.* casos difíciles (iframes, alerts, upload...)
tests/com.demoqa.* tablas dinámicas
tests/dev.demoplaywright.* mocking de red
tests/dev.playwright.* responsive desktop y móvil
tests/com.automationexercise.* cliente de API y tests de API
.github/workflows/ pipelines de integración continua
```

## Integración continua
Cada Pull Request a `main` ejecuta los proyectos `chromium` y `api` en
GitHub Actions. El informe HTML queda como artefacto descargable en la
pestaña Actions. Las credenciales se leen de los secrets del repositorio.

By: Vanessa Piragine V.

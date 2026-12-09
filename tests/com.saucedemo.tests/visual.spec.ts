import { test, expect } from '../page-fixtures';
// Este archivo prueba la página de login: empieza sin sesión.
test.use({ storageState:{cookies: [], origins: [] } });

// Las imágenes de referencia dependen del navegador y del sistema operativo.
// Por ahora, las pruebas visuales solo corren en Chromium de escritorio.

test.skip(({ browserName, isMobile }) => browserName !== 'chromium' || isMobile, 'Las pruebas visuales solo corren en Chromium de escritorio');

test('La pagina de login se ve como se espera', async ({ loginPage, page }) => {
        await loginPage.navigateToLoginPage();
        await expect(page).toHaveScreenshot('login.png');
});
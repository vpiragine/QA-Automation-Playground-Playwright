import { test } from '../page-fixtures';

test('Permite introducir datos en tablas dinamicas', async ({ webTablesPage }) => {
    await webTablesPage.navigate();

    await webTablesPage.addNewUser({
        firstName: 'Juan',
        lastName: 'Perez',
        email: 'asd@asd.com',
        age: '30',
        salary: '50000',
        department: 'Ventas',
    });

    await webTablesPage.assertRowContainsText('Juan');
    await webTablesPage.assertRowContainsText('Perez');
});

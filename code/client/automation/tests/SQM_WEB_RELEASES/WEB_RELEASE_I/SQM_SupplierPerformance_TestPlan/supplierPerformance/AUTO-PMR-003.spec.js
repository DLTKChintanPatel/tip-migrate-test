'use strict';
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var em = requirePO('Modals/Error');
var test = this;
test.id = 'AUTO-PMR-003';
test.requirements = 'No Matching Requirements';
test.description = 'No error messages display when calculating monthly results for supplier 1013, month 4, year 2018.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        test.input = {
            processBy: 'bySupplierRadio',
            supplierId: '1013',
            month: '04',
            year: '2018'
        };
        go.to(processMonthlyResults);
    });

    it('Should not display an error message when calculating supplier rating by Supplier', function () {
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        since('An error message displayed when there should\'t be one.').expect(em.scope.isPresent()).toBe(false);
    });
});

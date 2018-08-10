'use strict';
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var sql = requireHelper('SQLTools');
var em = requirePO('Modals/Error');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-240';
test.requirements = 'No Matching Requirements';
test.description = 'The Application shall not allow internal user to calculate ratings using a subtier supplier.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var recordQuery = 'SELECT R.SUPPLIER AS SUPPLIER, TO_CHAR(R.DATE_REC, \'MM\') AS "MONTH", TO_CHAR(R.DATE_REC, \'YYYY\') AS "YEAR" FROM RI_RECORD R INNER JOIN G_VENDOR G ON R.SUPPLIER = G.V_NUMBER AND R.BUSINESS_UNIT = G.BUSINESS_UNIT WHERE R.DATE_REC IS NOT NULL AND G.SUBTIER_TYPE <> \'P\' AND R.BUSINESS_UNIT = \'' + businessUnit + '\'';
        // var failQuery = 'select * from ri_record where date_rec > sysdate';
        sql.query(recordQuery).then(function (result) {
            since('No usable data returned from SQL query.').expect(result.length > 0).toBe(true);
            console.log('Size of returned results: ' + result.length);
            console.log('Sample line from DB: ' + JSON.stringify(result[0]));
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.input = {
                processBy: 'bySupplierRadio',
                supplierId: result[num]['SUPPLIER'],
                // supplierId: supplierId,
                month: result[num]['MONTH'],
                year: result[num]['YEAR']
            };
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });
    });


    it('Should not allow the user to calculate supplier rating using a subtier supplier', function () {
        go.to(processMonthlyResults);
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        since('An error message did not display when there should be one.').expect(em.scope.isPresent()).toBe(true);
    });
});

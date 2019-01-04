'use strict';
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var receivingDelivery = requirePO('ProcessMonthlyResults/ReceivingDelivery');
var em = requirePO('Modals/Error');
var t = requireHelper('CommonTests');
var sql = requireHelper('SQLTools');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-018';
test.requirements = 'SM-REQ-263';
test.description = 'The Application shall calculate a supplier\'s rating when Supplier MRP status is U or A.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;
    test.u = {};
    test.a = {};

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var uQuery = 'SELECT R.SUPPLIER AS SUPPLIER,to_char(r.date_rec, \'MM\') as "MONTH", to_char(r.date_rec, \'YYYY\') as "YEAR" FROM RI_RECORD R INNER JOIN G_VENDOR G ON R.SUPPLIER = G.V_NUMBER AND R.DATE_REC IS NOT NULL AND G.PARENT_V_NUMBER IS NULL AND G.V_STATUS = \'U\' AND G.BUSINESS_UNIT = \'' + businessUnit + '\' AND R.BUSINESS_UNIT = \'' + businessUnit + '\'';
        var aQuery = 'SELECT R.SUPPLIER AS SUPPLIER,to_char(r.date_rec, \'MM\') as "MONTH", to_char(r.date_rec, \'YYYY\') as "YEAR" FROM RI_RECORD R INNER JOIN G_VENDOR G ON R.SUPPLIER = G.V_NUMBER AND R.DATE_REC IS NOT NULL AND G.PARENT_V_NUMBER IS NULL AND G.V_STATUS = \'A\' AND G.BUSINESS_UNIT = \'' + businessUnit + '\' AND R.BUSINESS_UNIT = \'' + businessUnit + '\'';
        sql.query(uQuery).then(function (result) {
            console.log('Size of returned results: ' + result.length);
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.u.input = {
                processBy: 'bySupplierRadio',
                supplierId: result[num]['SUPPLIER'],
                month: result[num]['MONTH'],
                year: result[num]['YEAR']
            };
            console.log('Randomly Chosen Input For Status U: ' + JSON.stringify(test.u.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });

        sql.query(aQuery).then(function (result) {
            console.log('Size of returned results: ' + result.length);
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.a.input = {
                processBy: 'bySupplierRadio',
                supplierId: result[num]['SUPPLIER'],
                month: result[num]['MONTH'],
                year: result[num]['YEAR']
            };
            console.log('Randomly Chosen Input For Status A: ' + JSON.stringify(test.a.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });
    });

    beforeEach(function() {
        go.to(processMonthlyResults);
    });

    it('Should calculate supplier rating for supplier with MRP status of U', function () {
        processMonthlyResults.enterData(test.u.input);
        processMonthlyResults.calculateButton.click();
        since('An error message displayed when there should\'t be one.').expect(em.scope.isPresent()).toBe(false);
        var field = {
            name: 'Receiving Delivery Rating Field',
            elem: receivingDelivery.riDeliveryRatingField
        };
        t.containsNumber(field);
    });

    it('Should calculate supplier rating for supplier with MRP status of A', function () {
        processMonthlyResults.enterData(test.a.input);
        processMonthlyResults.calculateButton.click();
        since('An error message displayed when there should\'t be one.').expect(em.scope.isPresent()).toBe(false);
        var field = {
            name: 'Receiving Delivery Rating Field',
            elem: receivingDelivery.riDeliveryRatingField
        };
        t.containsNumber(field);
    });

});

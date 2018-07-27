'use strict';
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var poDelivery = requirePO('ProcessMonthlyResults/PODelivery');
var em = requirePO('Modals/ErrorModal');
var t = requireHelper('CommonTests');
var sql = requireHelper('SQLTools');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-138';
test.requirements = 'SM-REQ-329';
test.description = 'The Application shall calculate a purchase order rating using the rate method of either window or scale.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;
    test.w = {};
    test.s = {};
    test.field = {
        name: 'PO Line Rating Field',
        elem: poDelivery.poLineRatingField
    };

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var wQuery = 'SELECT R.SUPPLIER AS SUPPLIER, R.DATE_REC AS DATE_REC FROM RI_RECORD R INNER JOIN G_VENDOR G ON R.SUPPLIER = G.V_NUMBER INNER JOIN SR_SETUP S ON S.SR_CATEGORY = G.SR_CATEGORY WHERE R.DATE_REC IS NOT NULL AND G.PARENT_V_NUMBER IS NULL AND S.PO_WINDOW_OR_SCALE = \'Window\' AND G.BUSINESS_UNIT = \'' + businessUnit + '\' AND R.BUSINESS_UNIT = \'' + businessUnit + '\' AND S.BUSINESS_UNIT = \'' + businessUnit + '\'';
        var sQuery = 'SELECT R.SUPPLIER AS SUPPLIER, R.DATE_REC AS DATE_REC FROM RI_RECORD R INNER JOIN G_VENDOR G ON R.SUPPLIER = G.V_NUMBER INNER JOIN SR_SETUP S ON S.SR_CATEGORY = G.SR_CATEGORY WHERE R.DATE_REC IS NOT NULL AND G.PARENT_V_NUMBER IS NULL AND S.PO_WINDOW_OR_SCALE = \'Scale\' AND G.BUSINESS_UNIT = \'' + businessUnit + '\' AND R.BUSINESS_UNIT = \'' + businessUnit + '\' AND S.BUSINESS_UNIT = \'' + businessUnit + '\'';
        sql.query(wQuery).then(function (result) {
            since('No usable data returned from SQL query.').expect(result.length > 0).toBe(true);
            console.log('Size of returned results: ' + result.length);
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.w.input = {
                processBy: 'bySupplierRadio',
                supplierId: result[num]['SUPPLIER'],
                month: ((result[num]['DATE_REC'].getMonth()) + 1),
                year: (result[num]['DATE_REC'].getFullYear())
            };
            console.log('Randomly Chosen Input For Rate Method Window: ' + JSON.stringify(test.w.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });

        sql.query(sQuery).then(function (result) {
            since('No usable data returned from SQL query.').expect(result.length > 0).toBe(true);
            console.log('Size of returned results: ' + result.length);
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.s.input = {
                processBy: 'bySupplierRadio',
                supplierId: result[num]['SUPPLIER'],
                month: ((result[num]['DATE_REC'].getMonth()) + 1),
                year: (result[num]['DATE_REC'].getFullYear())
            };
            console.log('Randomly Chosen Input For Rate Method Scale: ' + JSON.stringify(test.s.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });
    });

    it('Should calculate purchase order rating using rate method of window', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(test.w.input);
            processMonthlyResults.calculateButton.click();
            since('An error message displayed when there should\'t be one.').expect(em.scope.isPresent()).toBe(false);
            processMonthlyResults.poDeliveryTab.click();
            t.containsNumber(test.field);
        });
    });

    it('Should calculate purchase order rating using rate method of scale', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(test.s.input);
            processMonthlyResults.calculateButton.click();
            since('An error message displayed when there should\'t be one.').expect(em.scope.isPresent()).toBe(false);
            processMonthlyResults.poDeliveryTab.click();
            t.containsNumber(test.field);
        });
    });
});

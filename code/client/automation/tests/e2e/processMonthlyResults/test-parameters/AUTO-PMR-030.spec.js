'use strict';
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var sql = requireHelper('SQLTools');
var t = requireHelper('CommonTests');
var Chance = require('chance');
var dataSet = require('./AUTO-PMR-030.data');
var test = this;
test.id = 'AUTO-PMR-030';
test.requirements = 'SM-REQ-272';
test.description = 'The Application shall calculate ratings for all rating types when calculating a rating (Receiving, Nonconformance, Corrective Action, Purchase Order, Qualitative and Blended).';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var recordQuery = 'SELECT R.SUPPLIER AS SUPPLIER, R.DATE_REC AS DATE_REC FROM RI_RECORD R INNER JOIN G_VENDOR G ON R.SUPPLIER = G.V_NUMBER AND R.DATE_REC IS NOT NULL AND G.PARENT_V_NUMBER IS NULL AND G.BUSINESS_UNIT = \'' + businessUnit + '\' AND R.BUSINESS_UNIT = \'' + businessUnit + '\'';
        sql.query(recordQuery).then(function (result) {
            since('No usable data returned from SQL query.').expect(result.length > 0).toBe(true);
            console.log('Size of returned results: ' + result.length);
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.input = {
                processBy: 'bySupplierRadio',
                supplierId: result[num]['SUPPLIER'],
                // supplierId: supplierId,
                month: ((result[num]['DATE_REC'].getMonth()) + 1),
                year: (result[num]['DATE_REC'].getFullYear())
            };
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });
    });


    it('Should allow the user to calculate supplier rating by Supplier', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
        });

        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        since('The value in the Supplier ID field does not match what the user typed: #{message}').expect(processMonthlyResults.supplierBySupplierField.getAttribute('value')).toBe(test.input.supplierId);
    });

    using(dataSet, function (tab) {
        it('Should load the ' + tab.pageObj.name + ' tab after calculating rating with Supplier ID', function () {
            browser.getCurrentUrl().then(function (currentUrl) {
                if (currentUrl == tab.pageObj.url) {
                    //Do Nothing
                    console.log('Already on the ' + tab.pageObj.name + ' tab.');
                } else {
                    tab.link.click();
                }
            });

            since('The ' + tab.pageObj.name + ' tab did not load.').expect(tab.pageObj.scope.isPresent()).toBe(true);
        });

        using(tab.fields, function (field) {
            it(field.name + '\'s value is a number', function () {
                t.containsNumber(field);
            });
        });
    });
});

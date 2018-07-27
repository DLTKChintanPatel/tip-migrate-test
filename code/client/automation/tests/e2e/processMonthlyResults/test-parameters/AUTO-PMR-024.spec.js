'use strict';
var processMonthlyResults = requirePO('ProcessMonthlyResults');
// var TipGrid = requirePO('TipGrid');
var sql = requireHelper('SQLTools');
var t = requireHelper('CommonTests');
var em = requirePO('Modals/ErrorModal');
var Chance = require('chance');
var dataSet = require('./AUTO-PMR-024.data');
var test = this;
test.id = 'AUTO-PMR-024';
test.requirements = 'SM-REQ-1122';
test.description = 'The Application shall allow internal user to calculate ratings by Commodity.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var recordQuery = 'SELECT R.SUPPLIER AS SUPPLIER,R.COMM_REF_NUM AS COMMODITY_CODE,R.DATE_REC AS DATE_REC FROM RI_RECORD R INNER JOIN G_VENDOR G ON R.SUPPLIER = G.V_NUMBER AND R.DATE_REC IS NOT NULL AND R.COMM_REF_NUM IS NOT NULL AND G.PARENT_V_NUMBER IS NULL AND G.BUSINESS_UNIT = \'' + businessUnit + '\' AND R.BUSINESS_UNIT = \'' + businessUnit + '\'';
        sql.query(recordQuery).then(function (result) {
            since('No usable data returned from SQL query.').expect(result.length > 0).toBe(true);
            console.log('Size of returned results: ' + result.length);
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.input = {
                processBy: 'byCommodityCodeRadio',
                supplierId: result[num]['SUPPLIER'],
                // supplierId: supplierId,
                commodityCode: result[num]['COMMODITY_CODE'],
                month: ((result[num]['DATE_REC'].getMonth()) + 1),
                year: (result[num]['DATE_REC'].getFullYear())
            };
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });
    });

    it('Should allow the user to calculate supplier rating by Commodity Code', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
        });

        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        since('The value in the Commodity Code field does not match what the user typed: #{message}').expect(processMonthlyResults.commodityCodeField.getAttribute('value')).toBe(test.input.commodityCode);
    });

    using(dataSet, function (tab) {
        it('Should load the ' + tab.pageObj.name + ' tab after calculating rating with Commodity Code', function () {
        // it('Uses the given Commodity Code for all results returned in the ' + tab.pageObj.name + ' grid', function () {
            browser.getCurrentUrl().then(function (currentUrl) {
                if (currentUrl == tab.pageObj.url) {
                    //Do Nothing
                    console.log('Already on the ' + tab.pageObj.name + ' tab.');
                } else {
                    tab.link.click();
                }
            });

            since('The ' + tab.pageObj.name + ' tab did not load.').expect(tab.pageObj.scope.isPresent()).toBe(true);

            //TODO: Figure out if there's a way to check the grids versus Commodity Code since there is no "Commodity Code" column...
            // if (tab.grid) {
            //     var tipGrid = new TipGrid(tab.grid);

            //     tipGrid.mapColumns(["Commodity Code"]).then(function (rows) {
            //         if (rows.length > 0) {
            //             rows.forEach(function (row) {
            //                 since('Rating calculation should only use part number \'#{expected}\' but it includes part number \'#{actual}\'').expect(row["Commodity Code"]).toBe(test.input.commodityCode);
            //             });
            //         }
            //     });
            // }
        });

        using(tab.fields, function (field) {
            it(field.name + '\'s value is a number', function () {
                t.containsNumber(field);
            });
        });
    });
});

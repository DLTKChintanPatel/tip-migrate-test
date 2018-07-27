'use strict';

var since = require('jasmine2-custom-message');
var using = require('jasmine-data-provider');
var TipGrid = requirePO('TipGrid');
var sideMenu = requirePO('SideMenu')
var loginPage = requirePO('LoginPage');
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var em = requirePO('Modals/ErrorModal');
var sql = requireHelper('SQLTools');
var t = requireHelper('CommonTests');
var Chance = require('chance');
var dataSet = require('./AUTO-PMR-027.data');
var test = this;
test.id = 'AUTO-PMR-027';
test.requirements = 'SM-REQ-269';
test.description = 'The Application shall allow the internal user to calculate ratings for all suppliers in a single session';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var recordQuery = 'SELECT RI_RECORD.DATE_REC AS DATE_REC FROM RI_RECORD INNER JOIN G_VENDOR ON RI_RECORD.SUPPLIER = G_VENDOR.V_NUMBER AND RI_RECORD.DATE_REC IS NOT NULL AND G_VENDOR.PARENT_V_NUMBER IS NULL AND G_VENDOR.BUSINESS_UNIT = \'' + businessUnit + '\' AND RI_RECORD.BUSINESS_UNIT = \'' + businessUnit + '\'';
        sql.query(recordQuery).then(function (result) {
            console.log('Size of returned results: ' + result.length);
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.input = {
                processBy: 'bySupplierRadio',
                supplierId: '%',
                // supplierId: supplierId,
                month: ((result[num]['DATE_REC'].getMonth()) + 1),
                year: (result[num]['DATE_REC'].getFullYear())
            };
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });
    });


    it('Allows the user to attempt calculating ratings for all suppliers', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
        });

        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        since('An error message displayed when there should\'t be one.').expect(em.scope.isPresent()).toBe(false);
    });

    using(dataSet, function (tab) {
        it('Returns data for all suppliers in the ' + tab.pageObj.name + ' grid', function () {
            browser.getCurrentUrl().then(function (currentUrl) {
                if (currentUrl == tab.pageObj.url) {
                    //Do Nothing
                    console.log('Already on the ' + tab.pageObj.name + ' tab.');
                } else {
                    tab.link.click();
                }
            });

            var tipGrid = new TipGrid(tab.grid);
            tipGrid.getLastRow().then(function(lastRow) {
                since('The ' + tab.pageObj.name + ' grid is empty, but should contain records.').expect(lastRow>0).toBe(true);
            });

            // tipGrid.mapColumns(["Part Number"]).then(function (rows) {
            //     if (rows.length > 0) {
            //         rows.forEach(function (row) {
            //             since('Rating calculation should only use part number \'#{expected}\' but it includes part number \'#{actual}\'').expect(row["Part Number"]).toBe(test.input.partNumber);
            //         });
            //     }
            // });
        });

        using(tab.fields, function (field) {
            it(field.name + '\'s value is a number', function () {
                t.containsNumber(field);
            });
        });
    });
});

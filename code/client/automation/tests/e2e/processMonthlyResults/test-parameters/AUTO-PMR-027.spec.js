'use strict';
var path = require('./path.js');
var since = require('jasmine2-custom-message');
var using = require('jasmine-data-provider');
var TipGrid = require(path.pos + 'TipGrid.js');
var sideMenu = require(path.pos + 'SideMenu.js')
var loginPage = require(path.pos + 'LoginPage.js');
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var em = require(path.pos + 'Modals/ErrorModal.js');
var sql = require(path.tools + 'SQLTools.js');
var Chance = require('chance');
var dataSet = require('./AUTO-PMR-027.data.js');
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
                field.elem.getAttribute('value').then(function (value) {
                    // console.log('Value of ' + field.name + ': ' + value);
                    since('typeof parseFloat(' + field.name + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
                    since('isNaN(parseFloat(' + field.name + ')) returned true.').expect(isNaN(parseFloat(value))).toBe(false);
                    since(field.name + ' was an empty string.').expect(value).not.toBe('');
                    since(field.name + ' was an empty string.').expect(value).not.toBe(' ');
                    since(field.name + '\'s value was falsy.').expect(value).toBeTruthy();
                });
            });
        });
    });
});

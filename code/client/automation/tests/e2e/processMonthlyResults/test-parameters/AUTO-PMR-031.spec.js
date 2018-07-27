'use strict';

var since = require('jasmine2-custom-message');
var using = require('jasmine-data-provider');
var TipGrid = requirePO('TipGrid');
var sideMenu = requirePO('SideMenu')
var loginPage = requirePO('LoginPage');
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var em = requirePO('Modals/ErrorModal');
var t = requireHelper('CommonTests');
var sql = requireHelper('SQLTools');
var Chance = require('chance');
var dataSet = require('./AUTO-PMR-031.data');
var test = this;
test.id = 'AUTO-PMR-031';
test.requirements = 'SM-REQ-273';
test.description = 'The Application shall allow the internal user to calculate a specific Month/Year period.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var recordQuery = 'SELECT R.SUPPLIER AS SUPPLIER, R.DATE_REC AS DATE_REC FROM RI_RECORD R INNER JOIN G_VENDOR G ON R.SUPPLIER = G.V_NUMBER AND R.DATE_REC IS NOT NULL AND G.PARENT_V_NUMBER IS NULL AND G.BUSINESS_UNIT = \'' + businessUnit + '\' AND R.BUSINESS_UNIT = \'' + businessUnit + '\'';
        sql.query(recordQuery).then(function (result) {
            console.log('Size of returned results: ' + result.length);
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.input = {
                processBy: 'bySupplierRadio',
                supplierId: result[num]['SUPPLIER'],
                month: ((result[num]['DATE_REC'].getMonth()) + 1),
                year: (result[num]['DATE_REC'].getFullYear())
            };
            // day = ('0' + currentDate.getDate()).slice(-2),

            test.expectedFromDate = test.input.month.toString() + '/01/' + test.input.year.toString();
            test.lastDate = new Date(test.input.year, test.input.month, 0);
            test.lastDay = test.lastDate.getDate();
            test.expectedToDate = test.input.month.toString() + '/' + test.lastDay + '/' + test.input.year.toString()
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });
    });


    it('Allows the user to attempt calculating ratings for a specific month and year', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
        });

        processMonthlyResults.enterData(test.input);
        since('processMonthlyResults.monthField: #{message}').expect(processMonthlyResults.monthField.getAttribute('value')).toBe(test.input.month.toString());
        since('processMonthlyResults.yearField: #{message}').expect(processMonthlyResults.yearField.getAttribute('value')).toBe(test.input.year.toString());
        since('processMonthlyResults.fromDateField: #{message}').expect(processMonthlyResults.fromDateField.getAttribute('value')).toBe(test.expectedFromDate);
        since('processMonthlyResults.toDateField: #{message}').expect(processMonthlyResults.toDateField.getAttribute('value')).toBe(test.expectedToDate);
        processMonthlyResults.calculateButton.click();
        since('An error message displayed when there should\'t be one.').expect(em.scope.isPresent()).toBe(false);
    });

    using(dataSet, function (tab) {
        it('Returns data only for the given month and year in the ' + tab.pageObj.name + ' grid', function () {
            browser.getCurrentUrl().then(function (currentUrl) {
                if (currentUrl == tab.pageObj.url) {
                    //Do Nothing
                    console.log('Already on the ' + tab.pageObj.name + ' tab.');
                } else {
                    tab.link.click();
                }
            });

            if (tab.Grid) {
                var tipGrid = new TipGrid(tab.grid);
                tipGrid.mapColumns(["Date Received"]).then(function (rows) {
                    if (rows.length > 0) {
                        rows.forEach(function (row) {
                            var dateReceived = new Date(row["Date Received"]);
                            since(tab.pageObj.name + ' grid should only have records in the month of \'#{expected}\' but it includes records from the month of \'#{actual}\'').expect((dateReceived.getMonth() + 1)).toBe(test.input.month);
                            since(tab.pageObj.name + ' grid should only have records in the year of \'#{expected}\' but it includes records from the year of \'#{actual}\'').expect(dateReceived.getFullYear()).toBe(test.input.year);
                        });
                    }
                });
            }
        });
    });
});

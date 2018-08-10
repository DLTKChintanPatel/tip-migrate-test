'use strict';
var TipGrid = requirePO('TipGrid');
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var em = requirePO('Modals/Error');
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
        var recordQuery = 'SELECT R.SUPPLIER AS SUPPLIER, TO_CHAR(R.DATE_REC, \'MM\') AS "MONTH", TO_CHAR(R.DATE_REC, \'YYYY\') AS "YEAR" FROM RI_RECORD R INNER JOIN G_VENDOR G ON R.SUPPLIER = G.V_NUMBER AND R.DATE_REC IS NOT NULL AND G.PARENT_V_NUMBER IS NULL AND G.BUSINESS_UNIT = \'' + businessUnit + '\' AND R.BUSINESS_UNIT = \'' + businessUnit + '\'';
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
                month: result[num]['MONTH'],
                year: result[num]['YEAR']
            };
            // day = ('0' + currentDate.getDate()).slice(-2),

            test.expectedFromDate = test.input.month + '/01/' + test.input.year;
            test.lastDate = new Date(test.input.year, test.input.month, 0);
            test.lastDay = test.lastDate.getDate();
            test.expectedToDate = test.input.month + '/' + test.lastDay + '/' + test.input.year
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });
        go.to(processMonthlyResults);
    });


    it('Allows the user to attempt calculating ratings for a specific month and year', function () {
        processMonthlyResults.enterData(test.input);
        since('processMonthlyResults.monthField: #{message}').expect(processMonthlyResults.monthField.getAttribute('value')).toBe(test.input.month);
        since('processMonthlyResults.yearField: #{message}').expect(processMonthlyResults.yearField.getAttribute('value')).toBe(test.input.year);
        since('processMonthlyResults.fromDateField: #{message}').expect(processMonthlyResults.fromDateField.getAttribute('value')).toBe(test.expectedFromDate);
        since('processMonthlyResults.toDateField: #{message}').expect(processMonthlyResults.toDateField.getAttribute('value')).toBe(test.expectedToDate);
        processMonthlyResults.calculateButton.click();
        since('An error message displayed when there should\'t be one.').expect(em.scope.isPresent()).toBe(false);
    });

    using(dataSet, function (tab) {
        it('Returns data only for the given month and year in the ' + tab.pageObj.name + ' grid', function () {
            go.to(tab.pageObj);
            if (tab.Grid) {
                var tipGrid = new TipGrid(tab.grid);
                tipGrid.mapColumns(["Date Received"]).then(function (rows) {
                    if (rows.length > 0) {
                        rows.forEach(function (row) {
                            // var dateReceived = new Date(row["Date Received"]);
                            // since(tab.pageObj.name + ' grid should only have records in the month of \'#{expected}\' but it includes records from the month of \'#{actual}\'').expect((dateReceived.getMonth() + 1).toString()).toBe(test.input.month);
                            // since(tab.pageObj.name + ' grid should only have records in the year of \'#{expected}\' but it includes records from the year of \'#{actual}\'').expect(dateReceived.getFullYear().toString()).toBe(test.input.year);

                            //Please note that due to date/timezone issues between the database and Javascript's Date() function which caused me 
                            //to query from the database using TO_CHAR to receive a string instead of a date, I am using a simpler method (.slice())
                            //that would need to be changed if we ever display the date format differently (or add a user option to do so).
                            since(tab.pageObj.name + ' grid should only have records in the month of \'#{expected}\' but it includes records from the month of \'#{actual}\'').expect(row["Date Received"].slice(0,2)).toBe(test.input.month);
                            since(tab.pageObj.name + ' grid should only have records in the year of \'#{expected}\' but it includes records from the year of \'#{actual}\'').expect(row["Date Received"].slice(-4)).toBe(test.input.year);
                        });
                    }
                });
            }
        });
    });
});

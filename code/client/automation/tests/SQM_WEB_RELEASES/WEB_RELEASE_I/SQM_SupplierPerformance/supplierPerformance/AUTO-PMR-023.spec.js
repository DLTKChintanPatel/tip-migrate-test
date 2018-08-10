'use strict';
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var TipGrid = requirePO('TipGrid');
var sql = requireHelper('SQLTools');
var t = requireHelper('CommonTests');
var em = requirePO('Modals/Error');
var Chance = require('chance');
var dataSet = require('./AUTO-PMR-023.data');
var test = this;
test.id = 'AUTO-PMR-023';
test.requirements = 'SM-REQ-1121';
test.description = 'The Application shall allow internal user to calculate ratings by Part Number.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var recordQuery = 'SELECT R.SUPPLIER AS SUPPLIER,R.PART_NUMBER AS PART_NUMBER,to_char(r.date_rec, \'MM\') as "MONTH", to_char(r.date_rec, \'YYYY\') as "YEAR" FROM RI_RECORD R INNER JOIN G_VENDOR G ON R.SUPPLIER = G.V_NUMBER AND R.DATE_REC IS NOT NULL AND R.PART_NUMBER IS NOT NULL AND G.PARENT_V_NUMBER IS NULL AND G.BUSINESS_UNIT = \'' + businessUnit + '\' AND R.BUSINESS_UNIT = \'' + businessUnit + '\'';
        var failQuery = 'select * from ri_record where date_rec > sysdate';
        sql.query(recordQuery).then(function (result) {
            since('No usable data returned from SQL query.').expect(result.length > 0).toBe(true);
            console.log('Size of returned results: ' + result.length);
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.input = {
                processBy: 'byPartNumberRadio',
                supplierId: result[num]['SUPPLIER'],
                // supplierId: supplierId,
                partNumber: result[num]['PART_NUMBER'],
                month: result[num]['MONTH'],
                year: result[num]['YEAR']
            };
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });
        go.to(processMonthlyResults);
    });


    it('Should allow the user to calculate supplier rating by Part Number', function () {
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        since('The value in the Part Number field does not match what the user typed: #{message}').expect(processMonthlyResults.partNumberField.getAttribute('value')).toBe(test.input.partNumber);
    });

    using(dataSet, function (tab) {
        it('Should use the given Part Number for all results returned in the ' + tab.pageObj.name + ' grid', function () {
            go.to(tab.pageObj);
            if(tab.grid) {
                var tipGrid = new TipGrid(tab.grid);
    
                tipGrid.mapColumns(["Part Number"]).then(function (rows) {
                    if (rows.length > 0) {
                        rows.forEach(function (row) {
                            since('Rating calculation should only use part number \'#{expected}\' but it includes part number \'#{actual}\'').expect(row["Part Number"]).toBe(test.input.partNumber);
                        });
                    }
                });
            }
        });

        using(tab.fields, function (field) {
            it(field.name + '\'s value is a number', function () {
                t.containsNumber(field);
            });
        });
    });
});

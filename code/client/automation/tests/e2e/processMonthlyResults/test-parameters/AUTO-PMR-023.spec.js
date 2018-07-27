'use strict';
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var TipGrid = requirePO('TipGrid');
var sql = requireHelper('SQLTools');
var t = requireHelper('CommonTests');
var em = requirePO('Modals/ErrorModal');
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
        var recordQuery = 'SELECT RI_RECORD.SUPPLIER AS SUPPLIER,RI_RECORD.PART_NUMBER AS PART_NUMBER,RI_RECORD.DATE_REC AS DATE_REC FROM RI_RECORD INNER JOIN G_VENDOR ON RI_RECORD.SUPPLIER = G_VENDOR.V_NUMBER AND RI_RECORD.DATE_REC IS NOT NULL AND RI_RECORD.PART_NUMBER IS NOT NULL AND G_VENDOR.PARENT_V_NUMBER IS NULL AND G_VENDOR.BUSINESS_UNIT = \'' + businessUnit + '\' AND RI_RECORD.BUSINESS_UNIT = \'' + businessUnit + '\'';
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
                month: ((result[num]['DATE_REC'].getMonth()) + 1),
                year: (result[num]['DATE_REC'].getFullYear())
            };
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });
    });


    it('Should allow the user to calculate supplier rating by Part Number', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
        });

        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        since('The value in the Part Number field does not match what the user typed: #{message}').expect(processMonthlyResults.partNumberField.getAttribute('value')).toBe(test.input.partNumber);
    });

    using(dataSet, function (tab) {
        it('Should use the given Part Number for all results returned in the ' + tab.pageObj.name + ' grid', function () {
            browser.getCurrentUrl().then(function (currentUrl) {
                if (currentUrl == tab.pageObj.url) {
                    //Do Nothing
                    console.log('Already on the ' + tab.pageObj.name + ' tab.');
                } else {
                    tab.link.click();
                }
            });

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

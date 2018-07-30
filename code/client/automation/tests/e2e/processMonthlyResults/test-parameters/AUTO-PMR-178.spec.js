'use strict';
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var nonconformance = requirePO('ProcessMonthlyResults/Nonconformance');
var sql = requireHelper('SQLTools');
var t = requireHelper('CommonTests');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-178';
test.requirements = 'SM-REQ-1163';
test.description = 'The Application shall display final NC rating.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var recordQuery = 'select nonconform.nc_supplier as SUPPLIER, nonconform.nc_date_cls as NC_DATE_CLS from nonconform inner join g_vendor on nonconform.nc_supplier = g_vendor.v_number and nonconform.nc_supplier is not null and nonconform.nc_date_cls is not null and g_vendor.parent_v_number is null and nonconform.business_unit = \'' + businessUnit + '\' and g_vendor.business_unit = \'' + businessUnit + '\'';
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
                month: ((result[num]['NC_DATE_CLS'].getMonth()) + 1),
                year: (result[num]['NC_DATE_CLS'].getFullYear())
            };
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });
    });


    it('Value of Final NC Rating is a number', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
        });

        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        processMonthlyResults.nonconformanceTab.click();

        var field = {
            name: 'nonconformance.finalNcRatingField',
            elem: nonconformance.finalNcRatingField
        }

        t.containsNumber(field);
    });
});

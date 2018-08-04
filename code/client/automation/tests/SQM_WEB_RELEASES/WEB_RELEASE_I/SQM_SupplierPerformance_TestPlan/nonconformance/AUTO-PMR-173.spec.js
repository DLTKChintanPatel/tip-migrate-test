'use strict';
var TipGrid = requirePO('TipGrid');
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var nonconformance = requirePO('ProcessMonthlyResults/Nonconformance');
var sql = requireHelper('SQLTools');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-173';
test.requirements = 'SM-REQ-355';
test.description = 'The Application shall populate nonconformance Letter/Line item records used in the rating.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var recordQuery = 'select nonconform.nc_supplier as SUPPLIER, nonconform.nc_date_cls as NC_DATE_CLS from nonconform inner join g_vendor on nonconform.nc_supplier = g_vendor.v_number and nonconform.nc_supplier is not null and nonconform.nc_date_cls is not null and g_vendor.parent_v_number is null and nonconform.business_unit = \'' + businessUnit + '\' and g_vendor.business_unit = \'' + businessUnit + '\'';
        sql.query(recordQuery).then(function (result) {
            // console.log('Size of returned results: ' + result.length);
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            // console.log('num: ', num);
            test.input = {
                processBy: 'bySupplierRadio',
                supplierId: result[num]['SUPPLIER'],
                month: ((result[num]['NC_DATE_CLS'].getMonth()) + 1),
                year: (result[num]['NC_DATE_CLS'].getFullYear())
            };
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });
        go.to(processMonthlyResults);
    });

    it('Does not have an empty grid', function () {
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        go.to(nonconformance);
        var tipGrid = new TipGrid(nonconformance.nonconformanceGrid);
        //Two different ways to check if it's empty or not; unsure which way is best:
        since('The nonconformance grid was empty.').expect(tipGrid.isEmpty()).toBe(false);
        tipGrid.getLastRow().then(function (numRows) {
            since('The nonconformance grid was empty.').expect(numRows > 0).toBe(true);
        });
    });
});

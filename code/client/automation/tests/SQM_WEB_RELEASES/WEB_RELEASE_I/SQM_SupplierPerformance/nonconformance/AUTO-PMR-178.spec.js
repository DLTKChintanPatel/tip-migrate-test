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
        var recordQuery = 'select nc.nc_supplier as SUPPLIER, to_char(nc.nc_date_cls, \'MM\') as "MONTH", to_char(nc.nc_date_cls, \'YYYY\') as "YEAR" from nonconform nc inner join g_vendor g on nc.nc_supplier = g.v_number and g.business_unit = nc.business_unit where nc.nc_supplier is not null and nc.nc_date_cls is not null and g.parent_v_number is null and nc.business_unit = \'' + businessUnit + '\'';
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
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });
        go.to(processMonthlyResults);
    });

    it('Value of Final NC Rating is a number', function () {
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        go.to(nonconformance);
        var field = {
            name: 'nonconformance.finalNcRatingField',
            elem: nonconformance.finalNcRatingField
        }
        t.containsNumber(field);
    });
});

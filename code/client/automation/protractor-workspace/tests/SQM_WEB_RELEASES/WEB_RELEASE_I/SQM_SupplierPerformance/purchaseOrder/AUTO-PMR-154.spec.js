'use strict';
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var poDelivery = requirePO('ProcessMonthlyResults/PODelivery');
var TipGrid = requirePO('TipGrid');
var t = requireHelper('CommonTests');
var sql = requireHelper('SQLTools');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-154';
test.requirements = 'SM-REQ-340';
test.description = 'The Application shall set the "Purchasing  Activity" flag to \'N\' (no activity) if there are no purchase order line items due for the for the current month being rated.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;
    test.field = {
        name: 'Purchasing Activity Field',
        elem: poDelivery.purchasingActivityField
    };

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
//s.dormant_inactive_months
        var chance = new Chance();
        var poQuery = 'select unique r.supplier as "SUPPLIER", to_char(trunc(sysdate,\'mm\'), \'MM\') as "MONTH", to_char(trunc(sysdate,\'mm\'), \'YYYY\') as "YEAR" from ri_record r inner join g_vendor g on g.v_number = r.supplier and g.business_unit = r.business_unit inner join sr_setup s on s.sr_category = g.sr_category and s.business_unit = r.business_unit where g.parent_v_number is null and s.dormant_inactive_months > 0 and r.business_unit = \'' + businessUnit + '\' and r.due_date is not null and r.due_date between add_months(trunc(sysdate,\'mm\'),-s.dormant_inactive_months) and last_day(trunc(sysdate,\'mm\')) and r.supplier not in (select rr.supplier from ri_record rr where rr.due_date between trunc(sysdate,\'mm\') and last_day(trunc(sysdate,\'mm\')) and rr.business_unit = r.business_unit)';
        sql.query(poQuery).then(function (result) {
            console.log('result: ', result);
            since('No usable data returned from SQL query.').expect(result.length > 0).toBe(true);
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
        });
        go.to(processMonthlyResults);
    });

    it('Should set the Purchasing Activity flag to \'N\'', function () {
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        go.to(poDelivery);
        since(test.field.name + ' has value of #{actual}, but it should be #{expected}').expect(test.field.elem.getAttribute('value')).toBe('N');
    });
});

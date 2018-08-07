'use strict';
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var receivingDelivery = requirePO('ProcessMonthlyResults/ReceivingDelivery');
var sql = requireHelper('SQLTools');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-083';
test.requirements = 'SM-REQ-303';
test.description = 'The Application shall set the "Receiving Activity" flag to \'D\' (Dormant) if a supplier is considered dormant for the reporting period.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        var chance = new Chance();
		var currentDate = new Date();
		//The '0' + and .slice(-2) is to add leading zeroes to everything and then cut it down to only the final two characters.
		var month = ('0' + (currentDate.getMonth() + 1)).slice(-2);
		var year = currentDate.getFullYear();

        var recordQuery = 'select g.v_number as "SUPPLIER" from g_vendor g inner join sr_setup s on g.sr_category = s.sr_category and s.business_unit = g.business_unit where g.v_last_rec < add_months(TRUNC(SYSDATE) +1, (0-s.dormant_inactive_months)) and g.parent_v_number is null and g.business_unit = \'' + businessUnit + '\'';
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
                month: month,
                year: year
            };
            
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });

        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
        go.to(processMonthlyResults);
    });

    it('Should show the chosen supplier as dormant', function () {
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        since('Receiving Activity Field: #{message}').expect(receivingDelivery.receivingActivityField.getAttribute('value')).toBe('D');
    });
});

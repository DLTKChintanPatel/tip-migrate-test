'use strict';
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var receivingDelivery = requirePO('ProcessMonthlyResults/ReceivingDelivery');
var TipGrid = requirePO('TipGrid');
var sql = requireHelper('SQLTools');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-037';
test.requirements = 'SM-REQ-279';
test.description = 'The Application shall visually indicate "No Activity" in charts when there is no data available to calculate and we carry forward ratings from prior months.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        var chance = new Chance();
        //--Returns a list of suppliers who have receiving data for a month ago, but not this month.
        var recordQuery = 'select UNIQUE r.supplier as "SUPPLIER", trunc(sysdate,\'mm\') as "DATE" from ri_record r inner join g_vendor g on g.v_number = r.supplier and g.business_unit = r.business_unit where g.parent_v_number is null and r.business_unit = \'' + businessUnit + '\' and g.v_last_rec < trunc(sysdate,\'mm\')';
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
                month: ((result[num]['DATE'].getMonth()) + 1),
                year: (result[num]['DATE'].getFullYear())
            };
            
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });

        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
        go.to(processMonthlyResults);
    });

    it('Should show the chosen supplier as inactive', function () {
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        since('Receiving Activity Field: #{message}').expect(receivingDelivery.receivingActivityField.getAttribute('value')).toBe('N');
        var tipGrid = new TipGrid(receivingDelivery.receivingDeliveryGrid);
        tipGrid.mapGrid().then(function(rows) {
            since('The Receiving Delivery grid returned results but should be empty.').expect(rows.length == 0).toBe(true);
        });
        since('The Receiving Delivery grid should be empty but is missing the "noData" element.').expect(tipGrid.isEmpty()).toBe(true);
        since('The grid should contain the text #{expected} but instead it contains #{actual}').expect(tipGrid.noData.getAttribute('innerText')).toBe('No data');
    });
});

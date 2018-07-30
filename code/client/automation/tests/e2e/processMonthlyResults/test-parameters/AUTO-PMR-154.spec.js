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

        var chance = new Chance();
        var poQuery = 'select unique supplier as "SUPPLIER", add_months(trunc(sysdate,\'mm\'),-1) as "DATE" from ri_record where business_unit = \'' + businessUnit + '\' and supplier not in (select unique supplier from ri_record where due_date between add_months(trunc(sysdate,\'mm\'),-1) and last_day(add_months(trunc(sysdate,\'mm\'),-1)) and business_unit = \'' + businessUnit + '\' and supplier is not null)';
        sql.query(poQuery).then(function (result) {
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
                month: ((result[num]['DATE'].getMonth()) + 1),
                year: (result[num]['DATE'].getFullYear())
            };
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
        });
    });

    it('Should set the Purchasing Activity flag to \'N\'', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(test.input);
            processMonthlyResults.calculateButton.click();
            processMonthlyResults.poDeliveryTab.click();
            test.field.elem.getAttribute('value').then(function(value) {
                console.log('value: ', value);
                since(test.field.name + ' has value of #{actual}, but it should be #{expected}').expect(value).toBe('N');
            });
        });

    });
});

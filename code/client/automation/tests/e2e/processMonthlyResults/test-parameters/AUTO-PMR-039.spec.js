'use strict';
var path = require('./path.js');
var since = require('jasmine2-custom-message');
var sideMenu = require(path.pos + 'SideMenu.js')
var loginPage = require(path.pos + 'LoginPage.js');
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var receivingDelivery = require(path.pos + 'ProcessMonthlyResults/ReceivingDelivery');
var sql = require(path.tools + 'SQLTools.js');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-039';
test.requirements = 'SM-REQ-1123';
test.description = 'The Application shall display activity type "Dormant Activity" in grid colum when supplier is dormant.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        var chance = new Chance();
		var currentDate = new Date();
		//The '0' + and .slice(-2) is to add leading zeroes to everything and then cut it down to only the final two characters.
		var month = ('0' + (currentDate.getMonth() + 1)).slice(-2);
		var year = currentDate.getFullYear();

        var recordQuery = 'select g.v_number as "SUPPLIER" from g_vendor g inner join sr_setup s on g.sr_category = s.sr_category where g.v_last_rec < add_months(TRUNC(SYSDATE) +1, (0-s.dormant_inactive_months)) and g.parent_v_number is null and g.business_unit = \'' + businessUnit + '\' and s.business_unit = \'' + businessUnit + '\'';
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
    });

    it('Should show the chosen supplier as dormant', function () {
        sideMenu.processMonthlyResultsLink.click();
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        since('Receiving Activity Field: #{message}').expect(receivingDelivery.receivingActivityField.getAttribute('value')).toBe('D');
    });
});

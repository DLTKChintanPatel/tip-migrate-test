'use strict';
var path = require('./path.js');
var since = require('jasmine2-custom-message');
var sideMenu = require(path.pos + 'SideMenu.js')
var loginPage = require(path.pos + 'LoginPage.js');
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var receivingDelivery = require(path.pos + 'ProcessMonthlyResults/ReceivingDelivery');
var TipGrid = require(path.pos + 'TipGrid.js');
var sql = require(path.tools + 'SQLTools.js');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-038';
test.requirements = 'SM-REQ-280';
test.description = 'The Application shall display activity type "No Activity" in grid colum when there is no data available to display.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        var chance = new Chance();
		var currentDate = new Date();
		//The '0' + and .slice(-2) is to add leading zeroes to everything and then cut it down to only the final two characters.
		var month = ('0' + (currentDate.getMonth() + 1)).slice(-2);
		var year = currentDate.getFullYear();

        var recordQuery = 'select g.v_number as "SUPPLIER" from g_vendor g left join ri_record r on r.supplier = g.v_number where r.supplier is null and g.business_unit = \'' + businessUnit + '\'';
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

    it('Should show the chosen supplier as inactive', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
        });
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

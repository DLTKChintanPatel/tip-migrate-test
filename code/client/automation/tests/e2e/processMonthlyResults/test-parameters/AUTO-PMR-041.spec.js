'use strict';
var path = require('./path.js');
var since = require('jasmine2-custom-message');
var sideMenu = require(path.pos + 'SideMenu.js')
var loginPage = require(path.pos + 'LoginPage.js');
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var receivingDelivery = require(path.pos + '/ProcessMonthlyResults/ReceivingDelivery.js');
var em = require(path.pos + '/Modals/ErrorModal.js');
var sql = require(path.tools + 'SQLTools.js');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-041';
test.requirements = 'SM-REQ-281';
test.description = 'The Application shall support calculating ratings for old data.';
//I picked an arbitrary date of at least 2 years old to mean "old" data since it is not defined and we don't have much test data beyond that.

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        var chance = new Chance();
        var recordQuery = 'SELECT r.supplier AS SUPPLIER,r.date_rec AS DATE_REC FROM ri_record r INNER JOIN g_vendor g ON r.supplier = g.v_number AND r.date_rec < add_months(TRUNC(SYSDATE) +1, -24) AND g.parent_v_number IS NULL AND g.business_unit = \'' + businessUnit + '\' AND r.business_unit = \'' + businessUnit + '\'';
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
                // supplierId: supplierId,
                month: ((result[num]['DATE_REC'].getMonth()) + 1),
                year: (result[num]['DATE_REC'].getFullYear())
            };
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });

        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
    });


    it('Can calculate ratings for old data', function () {
        browser.wait(sideMenu.processMonthlyResultsLink.isPresent(), 10000).then(function () {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(test.input);
            processMonthlyResults.calculateButton.click();
            since('An error message displayed when attempting to calculate rating using "old" data.').expect(em.scope.isPresent()).toBe(false);

            var field = {
                name: 'Receiving Delivery Rating Field',
                elem: receivingDelivery.riDeliveryRatingField
            }

            field.elem.getAttribute('value').then(function (value) {
                // console.log('Value of ' + field.name + ': ' + value);
                since('typeof parseFloat(' + field.name + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
                since('isNaN(parseFloat(' + field.name + ')) returned true.').expect(isNaN(parseFloat(value))).toBe(false);
                since(field.name + ' was an empty string.').expect(value).not.toBe('');
                since(field.name + ' was an empty string.').expect(value).not.toBe(' ');
                since(field.name + '\'s value was falsy.').expect(value).toBeTruthy();
            });
        });
    });
});

'use strict';
var path = require('./path.js');
var since = require('jasmine2-custom-message');
var sideMenu = require(path.pos + 'SideMenu.js')
var loginPage = require(path.pos + 'LoginPage.js');
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var receivingQuality = require(path.pos + 'ProcessMonthlyResults/ReceivingQuality.js');
var sql = require(path.tools + 'SQLTools.js');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-109';
test.requirements = 'SM-REQ-1856';
test.description = 'The Application shall display number of pieces and lot rejected for the period.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var recordQuery = 'SELECT r.supplier AS SUPPLIER, r.date_rec AS DATE_REC FROM ri_record r INNER JOIN g_vendor g ON r.supplier = g.v_number WHERE r.qty_rejected > 0 AND r.lot_qty > 0 AND r.date_rec IS NOT NULL AND g.parent_v_number IS NULL AND g.business_unit = \'' + businessUnit + '\' AND r.business_unit = \'' + businessUnit + '\'';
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
                month: ((result[num]['DATE_REC'].getMonth()) + 1),
                year: (result[num]['DATE_REC'].getFullYear())
            };

            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
        });
    });


    it('Should display the number of pieces rejected for the reporting period', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
        });

        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        processMonthlyResults.receivingQualityTab.click();

        var field = {name: 'Rejected Pieces Field',elem: receivingQuality.rejectedPiecesField};
        since(field.name + ' is not present on screen.').expect(field.elem.isPresent()).toBe(true);
        field.elem.getAttribute('value').then(function (value) {
            // console.log('Value of ' + field.name + ': ' + value);
            since('typeof parseFloat(' + field.name + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
            since('isNaN(parseFloat(' + field.name + ')) returned true.').expect(isNaN(parseFloat(value))).toBe(false);
            since(field.name + ' was an empty string.').expect(value).not.toBe('');
            since(field.name + ' was an empty string.').expect(value).not.toBe(' ');
            since(field.name + '\'s value was falsy.').expect(value).toBeTruthy();
        });
    });

    it('Should display the number of lots rejected for the reporting period', function () {
        var field = {name: 'Rejected Lots Field',elem: receivingQuality.rejectedLotsField};
        since(field.name + ' is not present on screen.').expect(field.elem.isPresent()).toBe(true);
        field.elem.getAttribute('value').then(function (value) {
            // console.log('Value of ' + field.name + ': ' + value);
            since('typeof parseFloat(' + field.name + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
            since('isNaN(parseFloat(' + field.name + ')) returned true.').expect(isNaN(parseFloat(value))).toBe(false);
            since(field.name + ' was an empty string.').expect(value).not.toBe('');
            since(field.name + ' was an empty string.').expect(value).not.toBe(' ');
            since(field.name + '\'s value was falsy.').expect(value).toBeTruthy();
        });    });
});

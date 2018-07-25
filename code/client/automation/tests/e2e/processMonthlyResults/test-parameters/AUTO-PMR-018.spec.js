'use strict';
var path = require('./path.js');
var since = require('jasmine2-custom-message');
var sideMenu = require(path.pos + 'SideMenu.js')
var loginPage = require(path.pos + 'LoginPage.js');
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var receivingDelivery = require(path.pos + 'ProcessMonthlyResults/ReceivingDelivery.js');
var em = require(path.pos + 'Modals/ErrorModal.js');
var sql = require(path.tools + 'SQLTools.js');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-018';
test.requirements = 'SM-REQ-263';
test.description = 'The Application shall calculate a supplier\'s rating when Supplier MRP status is U or A.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;
    test.u = {};
    test.a = {};

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var uQuery = 'SELECT RI_RECORD.SUPPLIER AS SUPPLIER,RI_RECORD.DATE_REC AS DATE_REC FROM RI_RECORD INNER JOIN G_VENDOR ON RI_RECORD.SUPPLIER = G_VENDOR.V_NUMBER AND RI_RECORD.DATE_REC IS NOT NULL AND G_VENDOR.PARENT_V_NUMBER IS NULL AND G_VENDOR.V_STATUS = \'U\' AND G_VENDOR.BUSINESS_UNIT = \'' + businessUnit + '\' AND RI_RECORD.BUSINESS_UNIT = \'' + businessUnit + '\'';
        var aQuery = 'SELECT RI_RECORD.SUPPLIER AS SUPPLIER,RI_RECORD.DATE_REC AS DATE_REC FROM RI_RECORD INNER JOIN G_VENDOR ON RI_RECORD.SUPPLIER = G_VENDOR.V_NUMBER AND RI_RECORD.DATE_REC IS NOT NULL AND G_VENDOR.PARENT_V_NUMBER IS NULL AND G_VENDOR.V_STATUS = \'A\' AND G_VENDOR.BUSINESS_UNIT = \'' + businessUnit + '\' AND RI_RECORD.BUSINESS_UNIT = \'' + businessUnit + '\'';
        sql.query(uQuery).then(function (result) {
            console.log('Size of returned results: ' + result.length);
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.u.input = {
                processBy: 'bySupplierRadio',
                supplierId: result[num]['SUPPLIER'],
                month: ((result[num]['DATE_REC'].getMonth()) + 1),
                year: (result[num]['DATE_REC'].getFullYear())
            };
            console.log('Randomly Chosen Input For Status U: ' + JSON.stringify(test.u.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });

        sql.query(aQuery).then(function (result) {
            console.log('Size of returned results: ' + result.length);
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.a.input = {
                processBy: 'bySupplierRadio',
                supplierId: result[num]['SUPPLIER'],
                month: ((result[num]['DATE_REC'].getMonth()) + 1),
                year: (result[num]['DATE_REC'].getFullYear())
            };
            console.log('Randomly Chosen Input For Status A: ' + JSON.stringify(test.a.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });
    });


    it('Calculates supplier rating for supplier with MRP status of U', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
        });

        processMonthlyResults.enterData(test.u.input);
        processMonthlyResults.calculateButton.click();
        since('An error message displayed when there should\'t be one.').expect(em.scope.isPresent()).toBe(false);
        var field = {
            name: 'Receiving Delivery Rating Field',
            elem: receivingDelivery.riDeliveryRatingField
        };
        field.elem.getAttribute('value').then(function (value) {
            // console.log('Value of ' + field.name + ': ' + value);
            since('typeof parseFloat(' + field.name + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
            since('isNaN(parseFloat(' + field.name + ')) returned true.').expect(isNaN(parseFloat(value))).toBe(false);
            since(field.name + ' was an empty string.').expect(value).not.toBe('');
            since(field.name + ' was an empty string.').expect(value).not.toBe(' ');
            since(field.name + '\'s value was falsy.').expect(value).toBeTruthy();
        });
    });

    it('Calculates supplier rating for supplier with MRP status of A', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
        });

        processMonthlyResults.enterData(test.a.input);
        processMonthlyResults.calculateButton.click();
        since('An error message displayed when there should\'t be one.').expect(em.scope.isPresent()).toBe(false);
        var field = {
            name: 'Receiving Delivery Rating Field',
            elem: receivingDelivery.riDeliveryRatingField
        };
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

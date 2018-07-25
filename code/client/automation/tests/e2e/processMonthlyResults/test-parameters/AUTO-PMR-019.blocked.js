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
test.id = 'AUTO-PMR-019';
test.requirements = 'SM-REQ-264';
test.description = 'The Application shall not calculate Supplier rating when Supplier status is D.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;
    test.d = {};

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var dQuery = 'SELECT RI_RECORD.SUPPLIER AS SUPPLIER,RI_RECORD.DATE_REC AS DATE_REC FROM RI_RECORD INNER JOIN G_VENDOR ON RI_RECORD.SUPPLIER = G_VENDOR.V_NUMBER AND RI_RECORD.DATE_REC IS NOT NULL AND G_VENDOR.PARENT_V_NUMBER IS NULL AND G_VENDOR.V_STATUS = \'D\' AND G_VENDOR.BUSINESS_UNIT = \'' + businessUnit + '\' AND RI_RECORD.BUSINESS_UNIT = \'' + businessUnit + '\'';
        sql.query(dQuery).then(function (result) {
            since('Unable to find data necessary to complete test.').expect(result.length>0).toBe(true);
            console.log('Size of returned results: ' + result.length);
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.d.input = {
                processBy: 'bySupplierRadio',
                supplierId: result[num]['SUPPLIER'],
                month: ((result[num]['DATE_REC'].getMonth()) + 1),
                year: (result[num]['DATE_REC'].getFullYear())
            };
            console.log('Randomly Chosen Input For Status U: ' + JSON.stringify(test.d.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });
    });


    it('Does not calculate supplier rating for supplier with MRP status of D', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
        });

        processMonthlyResults.enterData(test.d.input);
        processMonthlyResults.calculateButton.click();
        //Not sure if an error message should display here or if just no results should return:
        since('An error message did not display when there should be one.').expect(em.scope.isPresent()).toBe(true);
        var field = {
            name: 'Receiving Delivery Rating Field',
            elem: receivingDelivery.riDeliveryRatingField
        };
        field.elem.getAttribute('value').then(function (value) {
            // console.log('Value of ' + field.name + ': ' + value);
            since('isNaN(parseFloat(' + field.name + ')) returned false.').expect(isNaN(parseFloat(value))).toBe(true);
            since(field.name + ' was not an empty string.').expect((value == '' || value == ' ')).toBe(true);
        });
    });
});

'use strict';
var path = require('./path.js');
var since = require('jasmine2-custom-message');
var sideMenu = require(path.pos + 'SideMenu.js')
var loginPage = require(path.pos + 'LoginPage.js');
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var nonconformance = require(path.pos + 'ProcessMonthlyResults/Nonconformance.js');
var sql = require(path.tools + 'SQLTools.js');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-178';
test.requirements = 'SM-REQ-1163';
test.description = 'The Application shall display final NC rating.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var recordQuery = 'select nonconform.nc_supplier as SUPPLIER, nonconform.nc_date_cls as NC_DATE_CLS from nonconform inner join g_vendor on nonconform.nc_supplier = g_vendor.v_number and nonconform.nc_supplier is not null and nonconform.nc_date_cls is not null and g_vendor.parent_v_number is null and nonconform.business_unit = \'' + businessUnit + '\' and g_vendor.business_unit = \'' + businessUnit + '\'';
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
                month: ((result[num]['NC_DATE_CLS'].getMonth()) + 1),
                year: (result[num]['NC_DATE_CLS'].getFullYear())
            };
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });
    });


    it('Value of Final NC Rating is a number', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
        });

        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        processMonthlyResults.nonconformanceTab.click();

        var field = {
            name: 'nonconformance.finalNcRatingField',
            elem: nonconformance.finalNcRatingField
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

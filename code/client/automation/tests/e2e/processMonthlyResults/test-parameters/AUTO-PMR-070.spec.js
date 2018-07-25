'use strict';
var path = require('./path.js');
var since = require('jasmine2-custom-message');
var TipGrid = require(path.pos + 'TipGrid.js');
var sideMenu = require(path.pos + 'SideMenu.js')
var topMenu = require(path.pos + 'TopMenu.js')
var loginPage = require(path.pos + 'LoginPage.js');
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var receivingDelivery = require(path.pos + 'ProcessMonthlyResults/ReceivingDelivery');
var sql = require(path.tools + 'SQLTools.js');
var Chance = require('chance');
var supplierCategory = require(path.pos + 'SupplierCategory.js');
var list = require(path.pos + 'SupplierCategory/List.js');
var receiving = require(path.pos + 'SupplierCategory/Receiving.js');
var comments = require(path.pos + 'SupplierCategory/Comments.js');
var test = this;
test.id = 'AUTO-PMR-070';
test.requirements = 'SM-REQ-293';
test.description = 'The Application shall allow the internal user to choose multiple Date Type setup parameter for generating reports.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        var chance = new Chance();
        var recordQuery = 'SELECT r.SUPPLIER AS SUPPLIER,r.PART_NUMBER AS PART_NUMBER,r.DATE_REC AS DATE_REC FROM RI_RECORD r INNER JOIN G_VENDOR g ON r.SUPPLIER = g.V_NUMBER AND r.DATE_REC IS NOT NULL AND r.DATE_COMPLETED IS NULL AND g.PARENT_V_NUMBER IS NULL AND g.BUSINESS_UNIT = \'' + businessUnit + '\' AND r.BUSINESS_UNIT = \'' + businessUnit + '\'';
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
            var vendorQuery = 'select g.sr_category as CATEGORY from g_vendor g where g.v_number = \'' + test.input.supplierId + '\' and g.BUSINESS_UNIT = \'' + businessUnit + '\'';
            sql.query(vendorQuery).then(function (vendorResult) {
                //There should always only be one entry in g_vendor for each BU and Supplier combo:
                test.supplierCategory = vendorResult[0]['CATEGORY'];
                var srQuery = 'select s.date_for_delivery as DELIVERYDATE from sr_setup s where s.sr_category = \'' + test.supplierCategory + '\' and s.business_unit = \'' + businessUnit + '\'';
                sql.query(srQuery).then(function (srResult) {
                    if (srResult[0]['DELIVERYDATE'] === null) {
                        test.originalDateSelection = 'P';
                    } else {
                        test.originalDateSelection = srResult[0]['DELIVERYDATE'];
                    }
                });
            });
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });

        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
    });

    it('Should allow the user to change the Supplier Category date type to: "Date Scheduled"', function () {
        //Date Scheduled
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(topMenu.settingsCog), 15000, 'Element taking too long to appear in the DOM').then(function () {
            topMenu.select('supplierCategoryLink');
            browser.wait(supplierCategory.scope.isPresent(), 5000);
            var srCategoryList = new TipGrid(list.supplierCategoryGrid);
            srCategoryList.selectRow({
                'SR Category': test.supplierCategory
            });
            supplierCategory.receivingTab.click();

            receiving.dateScheduledCheckbox.click();
            since('The Date Scheduled Checkbox is not checked even though it was just clicked on.').expect(receiving.dateScheduledCheckbox.getAttribute('checked')).toBe('true');
            supplierCategory.commentsTab.click();
            comments.saveButton.click();
        });

        sideMenu.processMonthlyResultsLink.click();
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();

        since('The Date Scheduled Radio Button is not used when calculating monthly rating.').expect(receivingDelivery.dateScheduledRadio.getAttribute('checked')).toBe('true');
    });

    it('Should allow the user to change the Supplier Category date type to: "Date Promised"', function () {
        //Date Promised
        topMenu.select('supplierCategoryLink');
        browser.wait(supplierCategory.scope.isPresent(), 5000);
        var srCategoryList = new TipGrid(list.supplierCategoryGrid);
        srCategoryList.selectRow({
            'SR Category': test.supplierCategory
        });
        supplierCategory.receivingTab.click();

        receiving.datePromisedCheckbox.click();
        since('The Date Promised Checkbox is not checked even though it was just clicked on.').expect(receiving.datePromisedCheckbox.getAttribute('checked')).toBe('true');
        supplierCategory.commentsTab.click();
        comments.saveButton.click();

        sideMenu.processMonthlyResultsLink.click();
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();

        since('The Date Promised Radio Button is not used when calculating monthly rating.').expect(receivingDelivery.datePromisedRadio.getAttribute('checked')).toBe('true');
    });

    it('Should allow the user to change the Supplier Category date type to: "Date MRP Needed"', function () {
        //Date MRP Needed
        topMenu.select('supplierCategoryLink');
        browser.wait(supplierCategory.scope.isPresent(), 5000);
        var srCategoryList = new TipGrid(list.supplierCategoryGrid);
        srCategoryList.selectRow({
            'SR Category': test.supplierCategory
        });
        supplierCategory.receivingTab.click();

        receiving.dateMrpNeededCheckbox.click();
        since('The Date MRP Needed Checkbox is not checked even though it was just clicked on.').expect(receiving.dateMrpNeededCheckbox.getAttribute('checked')).toBe('true');
        supplierCategory.commentsTab.click();
        comments.saveButton.click();

        sideMenu.processMonthlyResultsLink.click();
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();

        since('The Date MRP Needed Radio Button is not used when calculating monthly rating.').expect(receivingDelivery.dateMrpNeededRadio.getAttribute('checked')).toBe('true');
    });

    afterAll(function () {
        //Reset Date Type on Supplier Category to its original value:
        topMenu.select('supplierCategoryLink');
        browser.wait(supplierCategory.scope.isPresent(), 5000);
        var srCategoryList = new TipGrid(list.supplierCategoryGrid);
        srCategoryList.selectRow({
            'SR Category': test.supplierCategory
        });
        supplierCategory.receivingTab.click();

        if (test.originalDateSelection === 'M') {
            receiving.dateMrpNeededCheckbox.click();
        } else if (test.originalDateSelection === 'S') {
            receiving.dateScheduledCheckbox.click();
        } else {
            receiving.datePromisedCheckbox.click();
        }
        supplierCategory.commentsTab.click();
        comments.saveButton.click();
    });
});

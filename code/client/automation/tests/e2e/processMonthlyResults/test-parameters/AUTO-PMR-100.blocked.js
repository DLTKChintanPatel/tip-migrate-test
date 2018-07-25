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
test.id = 'AUTO-PMR-100';
test.requirements = 'SM-REQ-1849';
test.description = 'The Application Shall base quality ratings on Date Completed if the SR Category parameter "Base Quality Ratings on Date Received (Default is Date Completed)" is unchecked (F)alse.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        var chance = new Chance();
        //sr_setup.qual_uses_date_rec = 'F' or 'T'
        var recordQuery = 'SELECT r.supplier AS SUPPLIER, r.date_rec AS DATE_REC, s.qual_uses_date_rec as USE_REC from ri_record r INNER JOIN g_vendor g ON r.supplier = g.v_number INNER JOIN sr_setup s ON g.sr_category = s.sr_category WHERE r.date_rec IS NOT NULL AND g.parent_v_number IS NULL AND s.qual_uses_date_rec = \'T\' AND g.business_unit = \'' + businessUnit + '\' AND r.business_unit = \'' + businessUnit + '\' and s.business_unit = \'' + businessUnit + '\'';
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
            test.originalUseRec = result[num]['USE_REC'];
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });

        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
    });

    it('Should allow the user to change the Supplier Category "Base Quality Ratings on Date Received (Default is Date Completed)" to: False', function () {
        //Change to false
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

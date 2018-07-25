'use strict';
var path = require('./path.js');
var since = require('jasmine2-custom-message');
var TipGrid = require(path.pos + 'TipGrid.js');
var sideMenu = require(path.pos + 'SideMenu.js')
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
test.id = 'AUTO-PMR-069';
test.requirements = 'SM-REQ-1140';
test.description = 'The Application shall allow internal user to ignore blank dates or to treat blank dates as On Time.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        var chance = new Chance();
        var recordQuery = 'SELECT RI_RECORD.SUPPLIER AS SUPPLIER,RI_RECORD.PART_NUMBER AS PART_NUMBER,RI_RECORD.DATE_REC AS DATE_REC FROM RI_RECORD INNER JOIN G_VENDOR ON RI_RECORD.SUPPLIER = G_VENDOR.V_NUMBER AND RI_RECORD.DATE_REC IS NOT NULL AND RI_RECORD.DATE_COMPLETED IS NULL AND G_VENDOR.PARENT_V_NUMBER IS NULL AND G_VENDOR.BUSINESS_UNIT = \'' + businessUnit + '\' AND RI_RECORD.BUSINESS_UNIT = \'' + businessUnit + '\'';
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
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });

        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        topMenu.select('supplierCategoryLink');
        browser.wait(supplierCategory.scope.isPresent(), 5000);
        var srCategoryList = new TipGrid(list.supplierCategoryGrid);
        srCategoryList.selectRow({
            'SR Category': test.supplierCategory
        });
        supplierCategory.receivingTab.click();

        receiving.ignoreBlankDatesRadio.getAttribute('checked').then(function (checked) {
            test.ignoreBlankDatesRadio = checked;
        });
        receiving.treatBlankDatesRadio.getAttribute('checked').then(function (checked) {
            test.treatBlankDatesRadio = checked;
        });
    });

    it('Allows the user to ignore blank dates', function () {
        topMenu.select('supplierCategoryLink');
        browser.wait(supplierCategory.scope.isPresent(), 5000);
        var srCategoryList = new TipGrid(list.supplierCategoryGrid);
        srCategoryList.selectRow({'SR Category': test.supplierCategory});
        supplierCategory.receivingTab.click();
        receiving.ignoreBlankDatesRadio.click();
        supplierCategory.commentsTab.click();
        comments.saveButton.click();

        sideMenu.processMonthlyResultsLink.click();
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();

        test.rdGrid = new TipGrid(receivingDelivery.receivingDeliveryGrid);
        test.rdGrid.mapColumns(["Date Completed","Quantity Early","Quantity Late"]);
    });

    if('Allows the user to treat blank dates as on time', function() {

    });

    afterAll(function() {
        topMenu.select('supplierCategoryLink');
        browser.wait(supplierCategory.scope.isPresent(), 5000);
        var srCategoryList = new TipGrid(list.supplierCategoryGrid);
        srCategoryList.selectRow({
            'SR Category': test.supplierCategory
        });
        supplierCategory.receivingTab.click();

        if(test.ignoreBlankDatesRadio == 'true') {
            receiving.ignoreBlankDatesRadio.click();
        };
        if(test.treatBlankDatesRadio == 'true') {
            receiving.treatBlankDatesRadio.click();
        };

        supplierCategory.commentsTab.click();
        comments.saveButton.click(); 
    });
});

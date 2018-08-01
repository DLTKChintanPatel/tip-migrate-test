'use strict';
var TipGrid = requirePO('TipGrid');
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var receivingDelivery = requirePO('ProcessMonthlyResults/ReceivingDelivery');
var sql = requireHelper('SQLTools');
var Chance = require('chance');
var supplierCategory = requirePO('SupplierCategory');
var list = requirePO('SupplierCategory/List');
var receiving = requirePO('SupplierCategory/Receiving');
var comments = requirePO('SupplierCategory/Comments');
var test = this;
test.id = 'AUTO-PMR-071';
test.requirements = 'SM-REQ-294';
test.description = 'The Application shall use weights for pieces and lot to calculate overall rating.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;
    var chance = new Chance();

    beforeAll(function () {
        var recordQuery = 'SELECT RI_RECORD.SUPPLIER AS SUPPLIER,RI_RECORD.DATE_REC AS DATE_REC FROM RI_RECORD INNER JOIN G_VENDOR ON RI_RECORD.SUPPLIER = G_VENDOR.V_NUMBER AND RI_RECORD.DATE_REC IS NOT NULL AND RI_RECORD.DATE_COMPLETED IS NULL AND G_VENDOR.PARENT_V_NUMBER IS NULL AND G_VENDOR.BUSINESS_UNIT = \'' + businessUnit + '\' AND RI_RECORD.BUSINESS_UNIT = \'' + businessUnit + '\'';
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

            var vendorQuery = 'select unique g.sr_category as "CATEGORY" from g_vendor g where g.v_number = \'' + test.input.supplierId + '\' and g.BUSINESS_UNIT = \'' + businessUnit + '\'';
            sql.query(vendorQuery).then(function(vResults) {
                test.supplierCategory = vResults[0]['CATEGORY'];
            });
        });

        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        topMenu.select('supplierCategoryLink');
        browser.wait(supplierCategory.scope.isPresent(), 10000).then(function() {
            var srCategoryList = new TipGrid(list.supplierCategoryGrid);
            srCategoryList.selectRow({
                'SR Category': test.supplierCategory
            });
            supplierCategory.receivingTab.click();
    
            receiving.piecesDeliveryWeightField.getAttribute('value').then(function (value) {
                test.oldPiecesWeight = parseInt(value);
                console.log('test.oldPiecesWeight: ', test.oldPiecesWeight);
                test.newPiecesWeight = test.oldPiecesWeight >= 50 ? chance.integer({min: 0, max: 25}) : chance.integer({min: 75, max: 100});
                console.log('test.newPiecesWeight: ', test.newPiecesWeight);
            });
            receiving.lotsDeliveryWeightField.getAttribute('value').then(function (value) {
                test.oldLotsWeight = parseInt(value);
                console.log('test.oldLotsWeight: ', test.oldLotsWeight);
                test.newLotsWeight = 100 - test.newPiecesWeight;
                console.log('test.newLotsWeight: ', test.newLotsWeight);
            });
    
        });
    });
    
    it('Should use the user-specified weights for pieces and lots to calculate RI Delivery Rating', function () {
        sideMenu.processMonthlyResultsLink.click();
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        
        receivingDelivery.riDeliveryRatingField.getAttribute('value').then(function(oldRating) {
            console.log('oldRating: ', oldRating);
            topMenu.select('supplierCategoryLink');
            browser.wait(supplierCategory.scope.isPresent(), 10000);
            var srCategoryList = new TipGrid(list.supplierCategoryGrid);
            srCategoryList.selectRow({'SR Category': test.supplierCategory});
            supplierCategory.receivingTab.click();
            receiving.piecesDeliveryWeightField.click().clear().sendKeys(test.newPiecesWeight);
            receiving.lotsDeliveryWeightField.click().clear().sendKeys(test.newLotsWeight);
            supplierCategory.commentsTab.click();
            comments.saveButton.click();

            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(test.input);
            processMonthlyResults.calculateButton.click();
    
            receivingDelivery.riDeliveryRatingField.getAttribute('value').then(function(newRating) {    
                console.log('newRating: ', newRating);
                since('RI Delivery Rating was calculated the same even though user changes weights of pieces of lots.').expect(newRating).not.toBe(oldRating);
            });
        });
    });

    afterAll(function() {
        topMenu.select('supplierCategoryLink');
        browser.wait(supplierCategory.scope.isPresent(), 10000);
        var srCategoryList = new TipGrid(list.supplierCategoryGrid);
        srCategoryList.selectRow({
            'SR Category': test.supplierCategory
        });
        supplierCategory.receivingTab.click();
        receiving.piecesDeliveryWeightField.click().clear().sendKeys(test.oldPiecesWeight);
        receiving.lotsDeliveryWeightField.click().clear().sendKeys(test.oldLotsWeight);
        supplierCategory.commentsTab.click();
        comments.saveButton.click(); 
    });
});

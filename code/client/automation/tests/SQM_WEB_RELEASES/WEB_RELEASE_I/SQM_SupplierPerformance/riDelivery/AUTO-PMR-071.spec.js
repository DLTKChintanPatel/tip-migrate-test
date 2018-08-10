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
        var recordQuery = 'SELECT R.SUPPLIER AS SUPPLIER,to_char(r.date_rec, \'MM\') as "MONTH", to_char(r.date_rec, \'YYYY\') as "YEAR" FROM RI_RECORD R INNER JOIN G_VENDOR G ON R.SUPPLIER = G.V_NUMBER AND R.DATE_REC IS NOT NULL AND R.DATE_COMPLETED IS NULL AND G.PARENT_V_NUMBER IS NULL AND G.BUSINESS_UNIT = \'' + businessUnit + '\' AND R.BUSINESS_UNIT = \'' + businessUnit + '\'';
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
                month: result[num]['MONTH'],
                year: result[num]['YEAR']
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

        go.to(list);
        browser.wait(list.scope.isPresent(), 10000).then(function() {
            var srCategoryList = new TipGrid(list.supplierCategoryGrid);
            srCategoryList.selectRow({
                'SR Category': test.supplierCategory
            });
            go.to(receiving);
    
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
        go.to(processMonthlyResults);
    });
    
    it('Should use the user-specified weights for pieces and lots to calculate RI Delivery Rating', function () {
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        
        receivingDelivery.riDeliveryRatingField.getAttribute('value').then(function(oldRating) {
            console.log('oldRating: ', oldRating);
            go.to(supplierCategory);
            browser.wait(supplierCategory.scope.isPresent(), 10000);
            var srCategoryList = new TipGrid(list.supplierCategoryGrid);
            srCategoryList.selectRow({'SR Category': test.supplierCategory});
            go.to(receiving);
            receiving.piecesDeliveryWeightField.click().clear().sendKeys(test.newPiecesWeight);
            receiving.lotsDeliveryWeightField.click().clear().sendKeys(test.newLotsWeight);
            go.to(comments);
            comments.saveButton.click();

            go.to(processMonthlyResults);
            processMonthlyResults.enterData(test.input);
            processMonthlyResults.calculateButton.click();
    
            receivingDelivery.riDeliveryRatingField.getAttribute('value').then(function(newRating) {    
                console.log('newRating: ', newRating);
                since('RI Delivery Rating was calculated the same even though user changes weights of pieces of lots.').expect(newRating).not.toBe(oldRating);
            });
        });
    });

    afterAll(function() {
        go.to(list);
        browser.wait(list.scope.isPresent(), 10000);
        var srCategoryList = new TipGrid(list.supplierCategoryGrid);
        srCategoryList.selectRow({
            'SR Category': test.supplierCategory
        });
        go.to(receiving);
        receiving.piecesDeliveryWeightField.click().clear().sendKeys(test.oldPiecesWeight);
        receiving.lotsDeliveryWeightField.click().clear().sendKeys(test.oldLotsWeight);
        go.to(comments);
        comments.saveButton.click(); 
    });
});

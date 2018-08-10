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
test.id = 'AUTO-PMR-069';
test.requirements = 'SM-REQ-1140';
test.description = 'The Application shall allow internal user to ignore blank dates or to treat blank dates as On Time.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        var chance = new Chance();
        var recordQuery = 'SELECT R.SUPPLIER AS SUPPLIER,R.PART_NUMBER AS PART_NUMBER,to_char(r.date_rec, \'MM\') as "MONTH", to_char(r.date_rec, \'YYYY\') as "YEAR" FROM RI_RECORD R INNER JOIN G_VENDOR G ON R.SUPPLIER = G.V_NUMBER AND G.BUSINESS_UNIT = R.BUSINESS_UNIT WHERE R.DATE_REC IS NOT NULL AND R.DATE_COMPLETED IS NULL AND G.PARENT_V_NUMBER IS NULL AND R.BUSINESS_UNIT = \'' + businessUnit + '\'';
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
        });

        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        go.to(supplierCategory);
        browser.wait(supplierCategory.scope.isPresent(), 5000);
        var srCategoryList = new TipGrid(list.supplierCategoryGrid);
        srCategoryList.selectRow({
            'SR Category': test.supplierCategory
        });
        go.to(receiving);

        receiving.ignoreBlankDatesRadio.getAttribute('checked').then(function (checked) {
            test.ignoreBlankDatesRadio = checked;
        });
        receiving.treatBlankDatesRadio.getAttribute('checked').then(function (checked) {
            test.treatBlankDatesRadio = checked;
        });
    });

    it('Allows the user to ignore blank dates', function () {
        go.to(list);
        browser.wait(list.scope.isPresent(), 5000);
        var srCategoryList = new TipGrid(list.supplierCategoryGrid);
        srCategoryList.selectRow({'SR Category': test.supplierCategory});
        go.to(receiving);
        receiving.ignoreBlankDatesRadio.click();
        go.to(comments);
        comments.saveButton.click();

        go.to(processMonthlyResults);
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();

        test.rdGrid = new TipGrid(receivingDelivery.receivingDeliveryGrid);
        test.rdGrid.mapColumns(["Date Completed","Quantity Early","Quantity Late"]);
    });

    it('Allows the user to treat blank dates as on time', function() {

    });

    afterAll(function() {
        go.to(list);
        browser.wait(list.scope.isPresent(), 5000);
        var srCategoryList = new TipGrid(list.supplierCategoryGrid);
        srCategoryList.selectRow({
            'SR Category': test.supplierCategory
        });
        go.to(receiving);

        if(test.ignoreBlankDatesRadio == 'true') {
            receiving.ignoreBlankDatesRadio.click();
        };
        if(test.treatBlankDatesRadio == 'true') {
            receiving.treatBlankDatesRadio.click();
        };

        go.to(comments);
        comments.saveButton.click(); 
    });
});

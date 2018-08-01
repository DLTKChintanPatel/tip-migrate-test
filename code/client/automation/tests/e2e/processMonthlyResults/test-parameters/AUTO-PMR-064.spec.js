'use strict';
var supplierCategory = requirePO('SupplierCategory');
var list = requirePO('SupplierCategory/List');
var receiving = requirePO('SupplierCategory/Receiving');
var general = requirePO('SupplierCategory/General');
var sql = requireHelper('SQLTools');
var Chance = require('chance');
var TipGrid = requirePO('TipGrid');
var test = this;
test.id = 'AUTO-PMR-064';
test.requirements = 'SM-REQ-1136';
test.description = 'The application shall allow user to set scale factor for late days using positive number when rate method is scale.'

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;
    var chance = new Chance();

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var recordQuery = 'SELECT S.SR_CATEGORY AS "CATEGORY" FROM SR_SETUP S WHERE S.WIN_OR_SCALE_DEL = \'Scale\' AND S.BUSINESS_UNIT = \'' + businessUnit + '\'';
        sql.query(recordQuery).then(function (result) {
            console.log('Size of returned results: ' + result.length);
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.supplierCategory = result[num]['CATEGORY'];
            console.log('Randomly Chosen Category: ' + JSON.stringify(test.supplierCategory));
            // console.log('Input used: ' + JSON.stringify(result[num]));

            var vendorQuery = 'select unique g.sr_category as "CATEGORY" from g_vendor g where g.v_number = \'' + test.input.supplierId + '\' and g.BUSINESS_UNIT = \'' + businessUnit + '\'';
            sql.query(vendorQuery).then(function(vResults) {
                test.supplierCategory = vResults[0]['CATEGORY'];
            });
        });

        test.numRows = chance.integer({
            min: 2,
            max: 10
        });
        test.rowsToAdd = new Array();
    });

    it('Allows the user to add new rows to the scale factor grid containing positive values in the Days column', function () {
        topMenu.select('supplierCategoryLink');
        browser.wait(supplierCategory.scope.isPresent(), 5000).then(function() {
            var srCategoryList = new TipGrid(list.supplierCategoryGrid);
            srCategoryList.selectRow({
                'SR Category': test.supplierCategory
            });
        });
        browser.wait(general.scope.isPresent(), 5000).then(function () {
            supplierCategory.receivingTab.click();
            test.scaleGrid = new TipGrid(receiving.scaleFactorGrid);


            test.scaleGrid.mapColumns(["Days (Early/Late)", "Scale Factor"]).then(function (originalGrid) {
                var highestExisting = -10000000;
                originalGrid.forEach(function (row) {
                    if (parseInt(row["Days (Early/Late)"]) > highestExisting) {
                        highestExisting = parseInt(row["Days (Early/Late)"]);
                    }
                });
                if (highestExisting < -1) {
                    highestExisting = -1;
                }

                for (var x = 0; x < test.numRows; x++) {
                    var days = chance.integer({
                        min: highestExisting + 1,
                        max: highestExisting + 26
                    });
                    var scale = chance.floating({
                        min: 0,
                        max: 100,
                        fixed: 2
                    });
                    test.rowsToAdd.push({
                        'Days (Early/Late)': days.toString(),
                        'Scale Factor': scale.toString()
                    });
                }
                // console.log('test.rowsToAdd: ', test.rowsToAdd);
                test.scaleGrid.addRows(test.rowsToAdd, true);
                test.scaleGrid.mapColumns(["Days (Early/Late)", "Scale Factor"]).then(function (newGrid) {
                    // console.log('newGrid: ', newGrid);
                    since('The Scale Factor Grid on screen is the same as it was prior to trying to add the new rows.').expect(newGrid).not.toBe(originalGrid);
                    var totalMatching = 0;
                    test.rowsToAdd.forEach(function (addedRow) {
                        //https://stackoverflow.com/questions/8217419/how-to-determine-if-javascript-array-contains-an-object-with-an-attribute-that-e
                        // vendors.filter(function(vendor){ return vendor.Name === "Magenic" });
                        if (newGrid.filter(function (row) {
                                return (row["Days (Early/Late)"] === addedRow["Days (Early/Late)"] && row["Scale Factor"] === addedRow["Scale Factor"])
                            })) {
                            totalMatching++;
                        }
                    });
                    since('The Scale Factor Grid on screen does not contain all of the newly added rows.').expect(totalMatching == test.rowsToAdd.length).toBe(true);
                });
            });
        });
    });
});

'use strict';
var path = require('./path.js');
var since = require('jasmine2-custom-message');
var topMenu = require(path.pos + 'TopMenu.js')
var loginPage = require(path.pos + 'LoginPage.js');
var supplierCategory = require(path.pos + 'SupplierCategory.js');
var list = require(path.pos + 'SupplierCategory/List.js');
var receiving = require(path.pos + 'SupplierCategory/Receiving.js');
var sql = require(path.tools + 'SQLTools.js');
var Chance = require('chance');
var TipGrid = require(path.pos + 'TipGrid.js');
var partial_compare = require('partial-compare');
var test = this;
test.id = 'AUTO-PMR-064';
test.requirements = 'SM-REQ-1136';
test.description = 'The application shall allow user to set scale factor for late days using positive number when rate method is scale.'

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    // var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        // var recordQuery = 'SELECT RI_RECORD.SUPPLIER AS SUPPLIER,RI_RECORD.PART_NUMBER AS PART_NUMBER,RI_RECORD.DATE_REC AS DATE_REC FROM RI_RECORD INNER JOIN G_VENDOR ON RI_RECORD.SUPPLIER = G_VENDOR.V_NUMBER AND RI_RECORD.DATE_REC IS NOT NULL AND RI_RECORD.PART_NUMBER IS NOT NULL AND G_VENDOR.PARENT_V_NUMBER IS NULL AND G_VENDOR.BUSINESS_UNIT = \'' + businessUnit + '\' AND RI_RECORD.BUSINESS_UNIT = \'' + businessUnit + '\'';
        // sql.query(recordQuery).then(function (result) {
        //     console.log('Size of returned results: ' + result.length);
        //     var num = chance.integer({
        //         min: 0,
        //         max: result.length - 1
        //     });
        //     console.log('num: ', num);
        //     test.input = {
        //         processBy: 'byPartNumberRadio',
        //         supplierId: result[num]['SUPPLIER'],
        //         // supplierId: supplierId,
        //         partNumber: result[num]['PART_NUMBER'],
        //         month: ((result[num]['DATE_REC'].getMonth()) + 1),
        //         year: (result[num]['DATE_REC'].getFullYear())
        //     };
        //     console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
        //     // console.log('Input used: ' + JSON.stringify(result[num]));
        // });

        //TODO: Set this dynamically? Or use the same name in all environments?
        //If I don't actually go to the comments tab and save the changes, I can use any randomly chosen supplier.
        test.supplierCategory = 'AUTOTESTING002';

        var numRows = chance.integer({
            min: 2,
            max: 10
        });
        test.rowsToAdd = new Array();
        // test.rowsToAdd = Array.apply(null, {length: numRows}).map(x => {'Days (Early/Late)':chance.integer({min: 0}).toString(),'Scale Factor':chance.floating({min: 0, fixed: 2}).toString()});

        for (var x = 0; x < numRows; x++) {
            test.rowsToAdd.push({
                'Days (Early/Late)': chance.integer({
                    min: 1,
                    max: 25
                }).toString(),
                'Scale Factor': chance.floating({
                    min: 0,
                    max: 100,
                    fixed: 2
                }).toString()
            });
        }
        // test.rowsToAdd.forEach(function(row, index) {
        //         var rowToAdd = {'Days (Early/Late)':chance.integer({min: 0}).toString(),'Scale Factor':chance.floating({min: 0, fixed: 2}).toString()};
        //         test.rowsToAdd[index] = rowToAdd;
        //     });
        console.log('test.rowsToAdd: ', test.rowsToAdd);
    });


    it('Allows the user to add new rows to the scale factor grid containing positive values in the Days column', function () {
        topMenu.select('supplierCategoryLink');
        browser.wait(supplierCategory.scope.isPresent(), 5000);
        var srCategoryList = new TipGrid(list.supplierCategoryGrid);
        srCategoryList.selectRow({
            'SR Category': test.supplierCategory
        });
        supplierCategory.receivingTab.click();
        var scaleGrid = new TipGrid(receiving.scaleFactorGrid);

        scaleGrid.mapGrid().then(function (originalGrid) {
            scaleGrid.addRows(test.rowsToAdd, true);
            scaleGrid.mapGrid().then(function (newGrid) {
                console.log('newGrid: ', newGrid);
                since('The Scale Factor Grid on screen is the same as it was prior to trying to add the new rows.').expect(newGrid).not.toBe(originalGrid);
                var totalMatching = 0;
                test.rowsToAdd.forEach(function (addedRow) {
                    newGrid.forEach(function (newRow) {
                        if (partial_compare(newRow, addedRow)) {
                            totalMatching++;
                        }
                    });
                });
                since('The Scale Factor Grid on screen does not contain all of the newly added rows.').expect(totalMatching == test.rowsToAdd.length).toBe(true);
                // since('Purposeful failure').expect(totalMatching == test.rowsToAdd.length).toBe(false);
            });
        });
    });
});

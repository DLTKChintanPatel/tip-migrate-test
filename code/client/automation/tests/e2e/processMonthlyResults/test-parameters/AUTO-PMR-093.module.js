'use strict';
var testId = 'AUTO-PMR-093';
var dataSet = 'PMR006';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var TipGrid = require(path.pos + 'TipGrid.js');
var sideMenu = require(path.pos + 'SideMenu.js')
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var receivingDelivery = require(path.pos + 'ProcessMonthlyResults/ReceivingDelivery.js');
var topMenu = require(path.pos + 'TopMenu.js')
var supplierCategory = require(path.pos + 'SupplierCategory.js');
var list = require(path.pos + 'SupplierCategory/List.js');
var receiving = require(path.pos + 'SupplierCategory/Receiving.js');
var comments = require(path.pos + 'SupplierCategory/Comments.js');

try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall count number of pieces/lots delivered before allowable days early as QtyEarly when rate method is Window.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-307'],
        // expected: {
        //     processMonthlyResults: {
        //         tabs: {
        //             receivingDelivery: {
        //                 radios: {
        //                     dateRangeWindowRadio: 'true'
        //                 }
        //             }
        //         }
        //     }
        // },
        runTest: function() {
            this.testFunction();
        },
        testFunction: function() {
            var calculatedEarlyPieces = 0;
            var calculatedEarlyLots = 0;
            var allowableDaysEarly = 0;
            var originalRateMethod = '';

            topMenu.select('supplierCategoryLink');
            browser.wait(supplierCategory.scope.isPresent(), 5000);
            list.selectSupplierCategory(data.expected.supplier.category);
            supplierCategory.receivingTab.click();

            // receiving.allowableDaysEarlyField.getAttribute('value').then(function(text) {
            //     allowableDaysEarly = parseInt(text);
            // });

            receiving.rateMethodDropdown.$('option[selected="selected"]').getAttribute('value').then(function(text) {
                originalRateMethod = text;
                if(text.trim() != 'Window') {
                    receiving.changeRateMethod('Window');
                    supplierCategory.commentsTab.click();
                    comments.saveButton.click();
                }
            });

            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();

            //TODO Technically I shouldn't read this value from this screen, I should read it from the Supplier Category. Or should I?
            //If this screen uses its own value, then this test will be right even if where the screen gets that value from is wrong.
            receivingDelivery.allowableDaysEarlyField.getAttribute('value').then(function(text) {
                allowableDaysEarly = parseInt(text);
                var tipGrid = new TipGrid(receivingDelivery.receivingDeliveryGrid);
                tipGrid.mapColumns(["Lots Early","Days Early","Lot Quantity"]).then(function(rows) {
                    rows.forEach(function(row) {
                        if(parseInt(row["Days Early"]) > allowableDaysEarly) {
                            calculatedEarlyLots += parseInt(row["Lots Early"]);
                            calculatedEarlyPieces += parseInt(row["Quantity Early"]);
                        }
                    });
                }).then(function() {
                    // console.log("AUTO-PMR-093 - Expecting earlyPiecesField to equal: " + calculatedEarlyPieces);
                    // console.log("AUTO-PMR-093 - Expecting earlyLotsField to equal: " + calculatedEarlyLots);
                    since('Calculated Early Pieces as #{expected}, but the Early Pieces field shows #{actual}.').expect(receivingDelivery.earlyPiecesField.getAttribute('value')).toEqual(calculatedEarlyPieces.toString());
                    since('Calculated Early Lots as #{expected}, but the Early Lots field shows #{actual}.').expect(receivingDelivery.earlyLotsField.getAttribute('value')).toEqual(calculatedEarlyLots.toString());
                });
                // console.log('allowableDaysEarly: ', allowableDaysEarly);
            });


            //Reset Rate Method if necessary
            if(originalRateMethod.trim() != data.expected.supplierCategory.tabs.receiving.dropdowns.rateMethodDropdown) {
                topMenu.select('supplierCategoryLink');
                browser.wait(supplierCategory.scope.isPresent(), 5000);
                list.selectSupplierCategory(data.expected.supplier.category);
                supplierCategory.receivingTab.click();
                receiving.changeRateMethod(data.expected.supplierCategory.tabs.receiving.dropdowns.rateMethodDropdown);
                supplierCategory.commentsTab.click();
                comments.saveButton.click();
            }
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
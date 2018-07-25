'use strict';
var testId = 'AUTO-PMR-095';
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
        title: 'The Application shall count number of pieces/lots delivered after allowable days late as QtyLate when rate method is Window.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-309'],
        // expected: {
        //     processMonthlyResults: {
        //         tabs: {
        //             receivingDelivery: {
        //                 fields: {
        //                     latePiecesField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.latePiecesField,
        //                     lateLotsField: data.expected.processMonthlyResults.tabs.receivingDelivery.fields.lateLotsField
        //                 },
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
            var calculatedLatePieces = 0;
            var calculatedLateLots = 0;
            var allowableDaysLate = 0;
            var originalRateMethod = '';

            topMenu.select('supplierCategoryLink');
            browser.wait(supplierCategory.scope.isPresent(), 5000);
            list.selectSupplierCategory(data.expected.supplier.category);
            supplierCategory.receivingTab.click();

            // receiving.allowableDaysLateField.getAttribute('value').then(function(text) {
            //     allowableDaysLate = parseInt(text);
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
            receivingDelivery.allowableDaysLateField.getAttribute('value').then(function(text) {
                allowableDaysLate = parseInt(text);
                var tipGrid = new TipGrid(receivingDelivery.receivingDeliveryGrid);
                tipGrid.mapColumns(["Lots Late","Days Late","Lot Quantity"]).then(function(rows) {
                    rows.forEach(function(row) {
                        if(parseInt(row["Days Late"]) > allowableDaysLate) {
                            calculatedLateLots += parseInt(row["Lots Late"]);
                            calculatedLatePieces += parseInt(row["Quantity Late"]);
                        }
                    });
                }).then(function() {
                    // console.log("AUTO-PMR-093 - Expecting latePiecesField to equal: " + calculatedLatePieces);
                    // console.log("AUTO-PMR-093 - Expecting lateLotsField to equal: " + calculatedLateLots);
                    since('Calculated Late Pieces as #{expected}, but the Late Pieces field shows #{actual}.').expect(receivingDelivery.latePiecesField.getAttribute('value')).toEqual(calculatedLatePieces.toString());
                    since('Calculated Late Lots as #{expected}, but the Late Lots field shows #{actual}.').expect(receivingDelivery.lateLotsField.getAttribute('value')).toEqual(calculatedLateLots.toString());
                });
                // console.log('allowableDaysLate: ', allowableDaysLate);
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
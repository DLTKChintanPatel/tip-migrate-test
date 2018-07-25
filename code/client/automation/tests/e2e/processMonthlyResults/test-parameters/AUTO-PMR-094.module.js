'use strict';
var testId = 'AUTO-PMR-094';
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
        title: 'The Application shall count pieces/lots as QtyEarly by multiplying Early quantity with Scale Factor of reception day if rate method is Scale.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-308'],
        // expected: {
        //     processMonthlyResults: {
        //         tabs: {
        //             receivingDelivery: {
        //                 radios: {
        //                     dateRangeScaleRadio: 'true'
        //                 }
        //             }
        //         }
        //     }
        // },
        runTest: function () {
            this.setup();
            this.testFunction();
            this.reset();
        },
        setup: function() {
            topMenu.select('supplierCategoryLink');
            browser.wait(supplierCategory.scope.isPresent(), 5000);
            list.selectSupplierCategory(data.expected.supplier.category);
            supplierCategory.receivingTab.click();
            receiving.changeRateMethod('Scale');
            supplierCategory.commentsTab.click();
            comments.saveButton.click();
        },
        testFunction: function () {
            var calculatedEarlyPieces = 0;
            var calculatedEarlyLots = 0;

            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();

            since('The Date Range calculation is showing as Window on the Receiving Delivery tab when it should be set to Scale.').expect(receivingDelivery.dateRangeScaleRadio.getAttribute('checked')).toBe('true');

            var scaleGrid = new TipGrid(receivingDelivery.daysEarlyLateGrid);
            scaleGrid.mapGrid().then(function (scaleRows) {
                since('The Scale Factor grid is empty.').expect(scaleRows.length>0).toBe(true);
                var tipGrid = new TipGrid(receivingDelivery.receivingDeliveryGrid);
                tipGrid.mapColumns(["Lots Early", "Days Early", "Lot Quantity"]).then(function (rows) {
                    rows.forEach(function (row) {
                        var daysEarly = parseInt(row["Days Early"]);
                        if(daysEarly > 0) {
                            var lowestIndex = 0;
                            scaleRows.forEach(function (scaleRow, scaleIndex) {
                                var scaleDays = parseInt(scaleRow["Days (Early/Late)"]);
                                if(scaleDays < 1 && (0-daysEarly) <= scaleDays) {
                                    // lowestDay = scaleDays;
                                    lowestIndex = scaleIndex;
                                }

                                // if (((scaleIndex + 1) < scaleRows.length) && (parseInt(row["Days Early"]) >= scaleDays) && (parseInt(row["Days Early"]) < parseInt(scaleRows[scaleIndex + 1]["Days (Early/Late)"]))) {
                                //     calculatedEarlyLots += (parseFloat(row["Lots Early"]) * parseFloat(scaleRow["Scale Factor"]));
                                //     calculatedEarlyPieces += (parseFloat(row["Quantity Early"]) * parseFloat(scaleRow["Scale Factor"]));
                                // } else if ((scaleIndex + 1) >= scaleRows.length) {
                                //     calculatedEarlyLots += (parseFloat(row["Lots Early"]) * parseFloat(scaleRows[scaleRows.length-1]["Scale Factor"]));
                                //     calculatedEarlyPieces += (parseFloat(row["Quantity Early"]) * parseFloat(scaleRows[scaleRows.length-1]["Scale Factor"]));
                                // }
                            });

                            calculatedEarlyLots += ((parseFloat(row["Lots Early"])*100) * (parseFloat(scaleRows[lowestIndex]["Scale Factor"])*100))/100;
                            calculatedEarlyPieces += ((parseFloat(row["Quantity Early"])*100) * (parseFloat(scaleRows[lowestIndex]["Scale Factor"])*100))/100;
                        }
                    });
                }).then(function () {
                    // console.log("AUTO-PMR-093 - Expecting earlyPiecesField to equal: " + calculatedEarlyPieces);
                    // console.log("AUTO-PMR-093 - Expecting earlyLotsField to equal: " + calculatedEarlyLots);
                    since('Calculated Early Pieces as #{expected}, but the Early Pieces field shows #{actual}.').expect(receivingDelivery.earlyPiecesField.getAttribute('value')).toEqual(calculatedEarlyPieces.toString());
                    since('Calculated Early Lots as #{expected}, but the Early Lots field shows #{actual}.').expect(receivingDelivery.earlyLotsField.getAttribute('value')).toEqual(calculatedEarlyLots.toString());
                });
            });
        },
        reset: function() {
            topMenu.select('supplierCategoryLink');
            browser.wait(supplierCategory.scope.isPresent(), 5000);
            list.selectSupplierCategory(data.expected.supplier.category);
            supplierCategory.receivingTab.click();
            receiving.changeRateMethod(data.expected.supplierCategory.tabs.receiving.dropdowns.rateMethodDropdown);
            supplierCategory.commentsTab.click();
            comments.saveButton.click();
        }
    }
} catch (e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}

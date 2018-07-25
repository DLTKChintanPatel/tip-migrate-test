'use strict';
var testId = 'AUTO-PMR-098';
var dataSet = 'PMR006';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var sideMenu = require(path.pos + 'SideMenu.js')
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var receivingDelivery = require(path.pos + 'ProcessMonthlyResults/ReceivingDelivery.js');
var topMenu = require(path.pos + 'TopMenu.js')
var supplierCategory = require(path.pos + 'SupplierCategory.js');
var list = require(path.pos + 'SupplierCategory/List.js');
var receiving = require(path.pos + 'SupplierCategory/Receiving.js');

try {
    var data = require(datapath + dataSet + '.module.js');
module.exports = {
    id: testId,
    title: 'The Application shall calculate final Receiving Delivery Rating using following equation: ((% On Time Pieces * Delivery Weighting of Pieces) + (% On Time Lots * Delivery Weighting of Lots)) / 100',
    dataSet: dataSet,
    input: data.input,
    requirements: ['SM-REQ-311'],
    runTest: function() {
        this.testFunction();
    },
    //calculate final Receiving Delivery Rating using following equation: 
    //((% On Time Pieces * Delivery Weighting of Pieces) + (% On Time Lots * Delivery Weighting of Lots)) / 100
    testFunction: function() {
        topMenu.select('supplierCategoryLink');
        browser.wait(supplierCategory.scope.isPresent(), 5000);
        list.selectSupplierCategory(data.expected.supplier.category);
        supplierCategory.receivingTab.click();
        var piecesWeight = 0;
        var lotsWeight = 0;

        receiving.piecesDeliveryWeightField.getAttribute('value').then(function(value) {
            piecesWeight = parseInt(value);
        });
        receiving.lotsDeliveryWeightField.getAttribute('value').then(function(value) {
            lotsWeight = parseInt(value);
        });

        sideMenu.processMonthlyResultsLink.click();
        processMonthlyResults.enterData(data.input);
        processMonthlyResults.calculateButton.click();

        receivingDelivery.percentOnTimePiecesField.getAttribute('value').then(function(text) {
            var percentOnTimePieces = parseFloat(text);
            receivingDelivery.percentOnTimeLotsField.getAttribute('value').then(function(text) {
                var percentOnTimeLots = parseFloat(text);
                //Multiplying and dividing the below by 100 to avoid Javascript decimal math issues.
                    var result = ((((percentOnTimePieces*100) * (piecesWeight*100)) + ((percentOnTimeLots*100) * (lotsWeight*100))) / 100)/100;
                    // console.log('result: ', result);
                    var expectedResult = (+result.toFixed(2)).toString();
                    // console.log('AUTO-PMR-098 expected result: ', expectedResult);
                    since('Calculated the Receiving Delivery Rating to be #{expected}, but the Receiving Delivery Rating Field shows #{actual}.').expect(receivingDelivery.riDeliveryRatingField.getAttribute('value')).toEqual(expectedResult);
            });
        });
    }
}
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
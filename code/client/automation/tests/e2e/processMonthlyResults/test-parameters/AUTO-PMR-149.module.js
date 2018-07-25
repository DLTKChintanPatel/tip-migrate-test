'use strict';
var testId = 'AUTO-PMR-149';
var dataSet = 'PMR001';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var sideMenu = require(path.pos + 'SideMenu.js')
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var poDelivery = require(path.pos + 'ProcessMonthlyResults/PODelivery.js');
var TipGrid = require(path.pos + 'TipGrid.js');

try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall count the total quantity early for the reporting period.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-335'],
        runTest: function() {
            this.testFunction();
        },
        testFunction: function() {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
            processMonthlyResults.poDeliveryTab.click();
            var tipGrid = new TipGrid(poDelivery.poDeliveryGrid);
			tipGrid.mapColumns(["Quantity Early"]).then(function(result) {
				var sum = 0;
				for(var i=0; i<result.length; i++) {
					sum += parseInt(result[i]["Quantity Early"]);
                }
                console.log('Sum of Quantity Early column: ', sum);
                poDelivery.earlyPiecesField.getAttribute('value').then(function(value) {
                    since('Sum of Quantity Early column in PO Delivery Grid (#{expected}) does not match PO Early Pieces Field (#{actual})').expect(parseInt(value)).toEqual(sum);
                });
			});
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
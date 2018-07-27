'use strict';
var testId = 'AUTO-PMR-150';
var dataSet = 'PMR001';

var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var sideMenu = requirePO('SideMenu')
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var poDelivery = requirePO('ProcessMonthlyResults/PODelivery');
var TipGrid = requirePO('TipGrid');

try {
    var data = require(datapath + dataSet + '.module');
    module.exports = {
        id: testId,
        title: 'The Application shall count the total quantity late for the reporting period.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-336'],
        runTest: function() {
            this.testFunction();
        },
        testFunction: function() {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
            processMonthlyResults.poDeliveryTab.click();
            var tipGrid = new TipGrid(poDelivery.poDeliveryGrid);
			tipGrid.mapColumns(["Quantity Late"]).then(function(result) {
				var sum = 0;
				for(var i=0; i<result.length; i++) {
                    sum += parseInt(result[i]["Quantity Late"]);
				}
                console.log('Sum of Quantity Late column: ', sum);
                poDelivery.latePiecesField.getAttribute('value').then(function(value){
                    since('Sum of Quantity Late column in PO Delivery Grid (#{expected}) does not match PO Late Pieces Field (#{actual})').expect(parseInt(value)).toEqual(sum);
                });
			});
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
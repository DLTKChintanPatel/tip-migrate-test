'use strict';
var testId = 'AUTO-PMR-149';
var dataSet = 'PMR001';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var processMonthlyResults = require('../../../../page-objects/ProcessMonthlyResults.js');
var poDelivery = require('../../../../page-objects/ProcessMonthlyResults/PODelivery.js');
var tipGrid = require('../../../../page-objects/TipGrid.js');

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
            processMonthlyResults.poDeliveryTab.click();
            poDelivery.earlyPiecesField.getAttribute('value').then(function(value) {
                tipGrid.sumColumn(poDelivery.poDeliveryGrid,'Quantity Early',value);
            });
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
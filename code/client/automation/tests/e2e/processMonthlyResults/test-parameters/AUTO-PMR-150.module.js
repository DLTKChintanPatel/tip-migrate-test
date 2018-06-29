'use strict';
var testId = 'AUTO-PMR-150';
var dataSet = 'PMR001';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var processMonthlyResults = require('../../../../page-objects/ProcessMonthlyResults.js');
var poDelivery = require('../../../../page-objects/ProcessMonthlyResults/PODelivery.js');
var tipGrid = require('../../../../page-objects/TipGrid.js');

try {
    var data = require(datapath + dataSet + '.module.js');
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
            processMonthlyResults.poDeliveryTab.click();
            poDelivery.latePiecesField.getAttribute('value').then(function(value) {
                tipGrid.sumColumn(poDelivery.poDeliveryGrid,'Quantity Late',value);
            });
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
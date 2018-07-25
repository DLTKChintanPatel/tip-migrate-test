'use strict';
var testId = 'AUTO-PMR-169';
var dataSet = 'PMR001';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var sideMenu = require(path.pos + 'SideMenu.js')
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var nonconformance = require(path.pos + 'ProcessMonthlyResults/nonconformance.js');
var TipGrid = require(path.pos + 'TipGrid.js');

try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        //This test reads the "Lot Quantity" column values from the Receiving Delivery grid and adds them up, then checks the "Received Pieces" field to ensure it got the same value.
        id: testId,
        title: 'The Application shall count the total number of pieces and lots rated for the reporting periods.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-351'],
        runTest: function () {
            this.testFunction();
        },
        testFunction: function () {
            sideMenu.processMonthlyResultsLink.click();
            var piecesSum = 0;
            var lotsSum = 0;
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
            processMonthlyResults.nonconformanceTab.click();
            nonconformance.lotsRatedField.getAttribute('value').then(function (lotsRated) {
                nonconformance.piecesRatedField.getAttribute('value').then(function (piecesRated) {
                    var tipGrid = new TipGrid(nonconformance.nonconformanceGrid);
                    tipGrid.mapColumns(["Pieces Rated", "Lots Rated"]).then(function (rows) {
                        rows.forEach(function (row) {
                            lotsSum += parseFloat(row["Lots Rated"]);
                            piecesSum += parseFloat(row["Pieces Rated"]);
                        });
                    }).then(function () {
                        since('The sum of the Pieces Rated column is #{expected}, but the Received Pieces field shows #{actual}.').expect(parseFloat(piecesRated)).toEqual(piecesSum);
                        since('The sum of the Lots Rated column is #{expected}, but the Received Pieces field shows #{actual}.').expect(parseFloat(lotsRated)).toEqual(lotsSum);
                    });
                });
            });
        }
    }
} catch (e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}

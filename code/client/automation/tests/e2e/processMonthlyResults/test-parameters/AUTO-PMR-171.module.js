'use strict';
var testId = 'AUTO-PMR-171';
var dataSet = 'PMR001';

var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var sideMenu = requirePO('SideMenu')
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var nonconformance = requirePO('ProcessMonthlyResults/nonconformance');
var TipGrid = requirePO('TipGrid');

try {
    var data = require(datapath + dataSet + '.module');
    module.exports = {
        id: testId,
        title: 'The Application shall set the "Nonconformance Activity" flag to "A" ( NC Activity) if there has been one or more nonconforming record applicable to the current month being rated.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-353'],
        runTest: function () {
            this.testFunction();
        },
        testFunction: function () {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
            processMonthlyResults.nonconformanceTab.click();
            var tipGrid = new TipGrid(nonconformance.nonconformanceGrid);
            tipGrid.mapGrid().then(function (rows) {
                since('Nonconformance grid was empty; it should contain records. Need to find different data to run this test.').expect(rows.length>0).toBe(true);
                since('nonconformanceActivityField: #{message}').expect(nonconformance.nonconformanceActivityField.getAttribute('value')).toBe('A');
            });
        }
    }
} catch (e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}

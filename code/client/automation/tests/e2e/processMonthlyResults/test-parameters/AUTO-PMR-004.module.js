'use strict';
var testId = 'AUTO-PMR-004'
var dataSet = 'PMR002';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var TipGrid = require(path.pos + 'TipGrid.js');
var sideMenu = require(path.pos + 'SideMenu.js')
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var receivingDelivery = require(path.pos + 'ProcessMonthlyResults/ReceivingDelivery.js');
var receivingQuality = require(path.pos + 'ProcessMonthlyResults/ReceivingQuality.js');
var correctiveAction = require(path.pos + 'ProcessMonthlyResults/CorrectiveAction.js');
var nonconformance = require(path.pos + 'ProcessMonthlyResults/Nonconformance.js');

try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'Process Monthly Results by Supplier and Commodity Code',
        dataSet: dataSet,
        input: data.input,
        requirements: ['None'],
        runTest: function() {
            this.testFunction();
        },
        testFunction: function() {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();

            var tabStrs = ['receivingDelivery','receivingQuality','correctiveAction','nonconformance'];
            var receivingDeliveryFields = ['riDeliveryRatingField'];
            var receivingQualityFields = ['riQualityRatingField'];
            var correctiveActionFields = ['trueCaRatingField','finalCaRatingField'];
            var nonconformanceFields = ['trueNcRatingField','finalNcRatingField'];

            tabStrs.forEach(function(tabStr) {
                var tabLink = eval('processMonthlyResults.' + tabStr + 'Tab');
                browser.getCurrentUrl().then(function(currentUrl) {
                    if(currentUrl == eval(tabStr+'.url')) {
                        //Do Nothing
                        console.log('Already on the ' + tabStr + ' tab.');
                    } else {
                        tabLink.click();   
                    }
                });
                var gridToCheck = eval(tabStr + '.' + tabStr + 'Grid');
                var tipGrid = new TipGrid(gridToCheck);
                tipGrid.mapColumns(["Part Number"]).then(function(rows) {
                    if(rows.length > 0) {
                        rows.forEach(function(row) {
                            since('Rating calculation should only use part number \'#{expected}\' but it includes part number \'#{actual}\'').expect(row["Part Number"]).toBe(data.input.partNumber);
                        });
                    }
                });
                var fieldsToCheck = eval(tabStr + 'Fields'); 
                fieldsToCheck.forEach(function(field) {
                    var fieldStr = tabStr + '.' + field;
                    var elem = eval(fieldStr);
                    elem.getAttribute('value').then(function(value) {
                        since('typeof parseFloat('+fieldStr + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
                        // console.log(fieldStr + ' parseFloat(value): ', parseFloat(value));
                        since('isNaN(parseFloat('+ fieldStr +')) returned true.').expect(isNaN(parseFloat(value))).toBe(false);
                        since(fieldStr + ' was an empty string.').expect(value).not.toBe('');
                        since(fieldStr + ' was an empty string.').expect(value).not.toBe(' ');
                        since(fieldStr + '\'s value was falsy.').expect(value).toBeTruthy();
                    });
                });
            });
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
'use strict';
var testId = 'AUTO-PMR-030';
var dataSet = 'PMR001';
var path = require('./path.js');
var since = require('jasmine2-custom-message');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var sideMenu = require(path.pos + 'SideMenu.js')
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var receivingDelivery = require(path.pos + 'ProcessMonthlyResults/ReceivingDelivery.js');
var receivingQuality = require(path.pos + 'ProcessMonthlyResults/ReceivingQuality.js');
var poDelivery = require(path.pos + 'ProcessMonthlyResults/PODelivery.js');
var correctiveAction = require(path.pos + 'ProcessMonthlyResults/CorrectiveAction.js');
var nonconformance = require(path.pos + 'ProcessMonthlyResults/Nonconformance.js');
var qualitative = require(path.pos + 'ProcessMonthlyResults/Qualitative.js');
var oneMonth = require(path.pos + 'ProcessMonthlyResults/OneMonth.js');
var threeMonth = require(path.pos + 'ProcessMonthlyResults/ThreeMonth.js');
var sixMonth = require(path.pos + 'ProcessMonthlyResults/SixMonth.js');
var twelveMonth = require(path.pos + 'ProcessMonthlyResults/TwelveMonth.js');

try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = { 
        id: testId,
        title: 'The Application shall calculate ratings for all rating types when calculating a rating (Receiving, Nonconformance, Corrective Action, Purchase Order, Qualitative and Blended).',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-272'],
        runTest: function() {
            this.testFunction();
        },
        testFunction: function() {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
            
            var tabNames = ['receivingDelivery','receivingQuality','poDelivery','correctiveAction','nonconformance','qualitative','oneMonth','threeMonth','sixMonth','twelveMonth'];
            var receivingDeliveryFields = ['riDeliveryRatingField'];
            var receivingQualityFields = ['riQualityRatingField'];
            var poDeliveryFields = ['poLineRatingField'];
            var correctiveActionFields = ['trueCaRatingField','finalCaRatingField'];
            var nonconformanceFields = ['trueNcRatingField','finalNcRatingField'];
            var qualitativeFields = ['qualitativeRatingField'];
            var oneMonthFields = [
                'riQualityRatingResultField','riQualityRatingQualityRatingField','riQualityRatingOverallRatingField',
                'riDeliveryRatingResultField','riDeliveryRatingDeliveryRatingField','riDeliveryRatingOverallRatingField',
                'poDeliveryResultField','poDeliveryDeliveryRatingField','poDeliveryOverallRatingField',
                'finalNcRatingResultField','finalNcRatingQualityRatingField','finalNcRatingOverallRatingField',
                'finalCaRatingResultField','finalCaRatingQualityRatingField','finalCaRatingOverallRatingField',
                'qualitativeAnalysisRatingResultField','qualitativeAnalysisRatingQualityRatingField','qualitativeAnalysisRatingOverallRatingField',
                'qualityOneMonthField','deliveryOneMonthField','overallOneMonthField'
            ];
            var threeMonthFields = [
                'riQualityRatingResultField','riQualityRatingQualityRatingField','riQualityRatingOverallRatingField',
                'riDeliveryRatingResultField','riDeliveryRatingDeliveryRatingField','riDeliveryRatingOverallRatingField',
                'poDeliveryResultField','poDeliveryDeliveryRatingField','poDeliveryOverallRatingField',
                'finalNcRatingResultField','finalNcRatingQualityRatingField','finalNcRatingOverallRatingField',
                'finalCaRatingResultField','finalCaRatingQualityRatingField','finalCaRatingOverallRatingField',
                'qualitativeAnalysisRatingResultField','qualitativeAnalysisRatingQualityRatingField','qualitativeAnalysisRatingOverallRatingField',
                'qualityThreeMonthField','deliveryThreeMonthField','overallThreeMonthField'
            ];
            var sixMonthFields = [
                'riQualityRatingResultField','riQualityRatingQualityRatingField','riQualityRatingOverallRatingField',
                'riDeliveryRatingResultField','riDeliveryRatingDeliveryRatingField','riDeliveryRatingOverallRatingField',
                'poDeliveryResultField','poDeliveryDeliveryRatingField','poDeliveryOverallRatingField',
                'finalNcRatingResultField','finalNcRatingQualityRatingField','finalNcRatingOverallRatingField',
                'finalCaRatingResultField','finalCaRatingQualityRatingField','finalCaRatingOverallRatingField',
                'qualitativeAnalysisRatingResultField','qualitativeAnalysisRatingQualityRatingField','qualitativeAnalysisRatingOverallRatingField',
                'qualitySixMonthField','deliverySixMonthField','overallSixMonthField'
            ];
            var twelveMonthFields = [
                'riQualityRatingResultField','riQualityRatingQualityRatingField','riQualityRatingOverallRatingField',
                'riDeliveryRatingResultField','riDeliveryRatingDeliveryRatingField','riDeliveryRatingOverallRatingField',
                'poDeliveryResultField','poDeliveryDeliveryRatingField','poDeliveryOverallRatingField',
                'finalNcRatingResultField','finalNcRatingQualityRatingField','finalNcRatingOverallRatingField',
                'finalCaRatingResultField','finalCaRatingQualityRatingField','finalCaRatingOverallRatingField',
                'qualitativeAnalysisRatingResultField','qualitativeAnalysisRatingQualityRatingField','qualitativeAnalysisRatingOverallRatingField',
                'qualityTwelveMonthField','deliveryTwelveMonthField','overallTwelveMonthField'
            ];
            tabNames.forEach(function(tabName) {
                eval(processMonthlyResults[(tabName+'Tab')]).click();
                var fieldsToCheck = eval(tabName + 'Fields');
                fieldsToCheck.forEach(function(field) {
                    var fieldStr = tabName + '.' + field;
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
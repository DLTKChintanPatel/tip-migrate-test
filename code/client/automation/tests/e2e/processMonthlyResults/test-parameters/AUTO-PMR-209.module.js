'use strict';
var testId = 'AUTO-PMR-209';
var dataSet = 'PMR001';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var sideMenu = require(path.pos + 'SideMenu.js')
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var qualitative = require(path.pos + 'ProcessMonthlyResults/Qualitative.js');

try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The application shall allow only read only access in the qualitative analysis tab.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-2067'],
        runTest: function() {
            this.testFunction();
        },
        testFunction: function() {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
            processMonthlyResults.qualitativeTab.click();
            var testStrA = '8392130';
            var testStrB = '7165';
            var fieldsToCheck = ['effectiveWeightField','effectiveRankField','effectiveScoreField','stockImpactWeightField','stockImpactRankField','stockImpactScoreField','qualitativeRatingField'];
            
            fieldsToCheck.forEach(function(field) {
                var fieldStr = 'qualitative.' + field;
                var elem = eval(fieldStr);
                expect(elem.isPresent()).toBe(true);
                expect(elem.getAttribute('readonly')).toBe('true');
                elem.getAttribute('value').then(function(originalValue) {
                    if(originalValue == testStrA) {
                        elem.sendKeys(testStrB);
                        since(fieldStr + ': #{message}').expect(elem.getAttribute('value')).not.toBe(testStrB);
                        since(fieldStr + ': #{message}').expect(elem.getAttribute('value')).toBe(originalValue);
                    } else {
                        elem.sendKeys(testStrA);
                        since(fieldStr + ': #{message}').expect(elem.getAttribute('value')).not.toBe(testStrA);
                        since(fieldStr + ': #{message}').expect(elem.getAttribute('value')).toBe(originalValue);
                    }
                });
            });
            //The above should evaluate out to the below for all fields listed:
            // expect(qualitative.effectiveWeightField.isPresent()).toBe(true);
            // expect(qualitative.effectiveWeightField.getAttribute('readonly')).toEqual('readonly');
            // qualitative.effectiveWeightField.getAttribute('value').then(function(originalValue) {
            //     if(originalValue == testStrA) {
            //         qualitative.effectiveWeightField.click().clear().sendKeys(testStrB);
            //         expect(qualitative.effectiveWeightField.getAttribute('value')).not.toBe(testStrB);
            //         expect(qualitative.effectiveWeightField.getAttribute('value')).toBe(originalValue);
            //     } else {
            //         qualitative.effectiveWeightField.click().clear().sendKeys(testStrA);
            //         expect(qualitative.effectiveWeightField.getAttribute('value')).not.toBe(testStrA);
            //         expect(qualitative.effectiveWeightField.getAttribute('value')).toBe(originalValue);
            //     }
            // });
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
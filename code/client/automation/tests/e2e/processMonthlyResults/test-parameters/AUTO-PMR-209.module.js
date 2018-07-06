'use strict';
var testId = 'AUTO-PMR-209';
var dataSet = 'PMR001';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var processMonthlyResults = require('../../../../page-objects/ProcessMonthlyResults.js');
var qualitative = require('../../../../page-objects/ProcessMonthlyResults/Qualitative.js');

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
            processMonthlyResults.qualitativeTab.click();
            var testStrA = '8392130';
            var testStrB = '7165';
            var fieldsToCheck = ['effectiveWeightField','effectiveRankField','effectiveScoreField','stockImpactWeightField','stockImpactRankField','stockImpactScoreField','qualitativeRatingField'];
            
            fieldsToCheck.forEach(function(field) {
                var fieldStr = 'qualitative.' + field;
                var elem = eval(fieldStr);
                expect(elem.isPresent()).toBe(true);
                expect(elem.getAttribute('readonly')).toEqual('readonly');
                elem.getAttribute('value').then(function(originalValue) {
                    if(originalValue == testStrA) {
                        elem.click().clear().sendKeys(testStrB);
                        expect(elem.getAttribute('value')).not.toBe(testStrB);
                        expect(elem.getAttribute('value')).toBe(originalValue);
                    } else {
                        elem.click().clear().sendKeys(testStrA);
                        expect(elem.getAttribute('value')).not.toBe(testStrA);
                        expect(elem.getAttribute('value')).toBe(originalValue);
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
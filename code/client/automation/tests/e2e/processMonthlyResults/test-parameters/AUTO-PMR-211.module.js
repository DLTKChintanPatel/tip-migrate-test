'use strict';
var testId = 'AUTO-PMR-211';
var dataSet = 'PMR001';
var since = require('jasmine2-custom-message');
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var sideMenu = require(path.pos + 'SideMenu.js')
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var qualitative = require(path.pos + 'ProcessMonthlyResults/Qualitative.js');
//TODO: There's an issue with logging all the way out in this test module that I will need to fix later. It's probably due to how the PMR.spec file is set up.
// var topMenu = require(path.pos + 'TopMenu.js');
// var loginPage = require(path.pos + 'LoginPage.js');

try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The application shall use the existing monthly results Qualitative Analysis information when re-processing a month/year reporting period that already exists in the DB.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-2113'],
        runTest: function() {
            this.testFunction();
        },
        testFunction: function() {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
            processMonthlyResults.qualitativeTab.click();
            var originalValues = {
                'effectiveWeightField': '',
                'effectiveRankField': '',
                'effectiveScoreField': '',
                'stockImpactWeightField': '',
                'stockImpactRankField': '',
                'stockImpactScoreField': '',
                'qualitativeRatingField': ''
            };
            var fieldsToCheck = ['effectiveWeightField','effectiveRankField','effectiveScoreField','stockImpactWeightField','stockImpactRankField','stockImpactScoreField','qualitativeRatingField'];
            
            fieldsToCheck.forEach(function(field) {
                var fieldStr = 'qualitative.' + field;
                var elem = eval(fieldStr);
                elem.getAttribute('value').then(function(originalValue) {  
                    originalValues[field] = originalValue;
                });
            });

            //TODO: There's an issue with logging all the way out in this test module that I will need to fix later. It's probably due to how the PMR.spec file is set up.
            // topMenu.logOut();
            // browser.waitForAngularEnabled(false);
            // loginPage.fullLogin();
            sideMenu.supplierMasterLink.click();
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click().then(function() {
                processMonthlyResults.qualitativeTab.click();
                fieldsToCheck.forEach(function(field) {
                    var fieldStr = 'qualitative.' + field;
                    var elem = eval(fieldStr);
                    elem.getAttribute('value').then(function(currentValue) {  
                        since(fieldStr + ' should be \'#{expected}\', but it\'s \'#{actual}\'').expect(originalValues[field]).toBe(currentValue);
                    });
                });
            });

        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
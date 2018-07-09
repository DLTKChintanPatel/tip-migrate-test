'use strict';
var testId = 'AUTO-PMR-219';
var dataSet = 'PMR001';
var since = require('jasmine2-custom-message');
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var topMenu = require('../../../../page-objects/TopMenu.js');
var supplierCategory = require('../../../../page-objects/SupplierCategory.js');
var processMonthlyResults = require('../../../../page-objects/ProcessMonthlyResults.js');
var oneMonth = require('../../../../page-objects/ProcessMonthlyResults/OneMonth.js');
var threeMonth = require('../../../../page-objects/ProcessMonthlyResults/ThreeMonth.js');
var sixMonth = require('../../../../page-objects/ProcessMonthlyResults/SixMonth.js');
var twelveMonth = require('../../../../page-objects/ProcessMonthlyResults/TwelveMonth.js');
var list = require('../../../../page-objects/SupplierCategory/List.js');
var blendedRating = require('../../../../page-objects/SupplierCategory/BlendedRating.js');

try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall provide a "QMI Rating  Weight" row that will be available to blend.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-133'],
        runTest: function() {
            this.testFunction();
        },
        testFunction: function() {
            topMenu.select('supplierCategoryLink');
            browser.wait(supplierCategory.scope.isPresent(), 5000);
            list.selectSupplierCategory(data.expected.supplier.category);
            supplierCategory.blendedRatingTab.click();

            var supplierCategoryValues = {
                'qualityQualitativeWeightField': '',
                'overallQualitativeWeightField': ''
            };

            var processMonthlyResultsFields = [
                'qualitativeAnalysisRatingQualitySettingsField',
                'qualitativeAnalysisRatingOverallSettingsField'
            ];
    
            var tabStrs = ['oneMonth','threeMonth','sixMonth','twelveMonth'];
    
            Object.keys(supplierCategoryValues).forEach(function(field) {
                var fieldStr = 'blendedRating.' + field;
                var elem = eval(fieldStr);
                elem.getAttribute('value').then(function(originalValue) {  
                    supplierCategoryValues[field] = originalValue;
                });
            });

            processMonthlyResults.goTo();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click().then(function() {
                tabStrs.forEach(function(tabStr) {
                    var tabLink = eval('processMonthlyResults.' + tabStr + 'Tab');
                    tabLink.click();    
                    processMonthlyResultsFields.forEach(function(field, fieldIndex) {
                        var fieldStr = tabStr + '.' + field;
                        var elem = eval(fieldStr);
                        elem.getAttribute('value').then(function(originalValue) {
                            expect(supplierCategoryValues[fieldIndex]).toBe(originalValue);
                        });
                    });
                });
            });
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
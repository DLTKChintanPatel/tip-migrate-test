'use strict';
var testId = 'AUTO-PMR-219';
var dataSet = 'PMR001';
var since = require('jasmine2-custom-message');

var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var topMenu = requirePO('TopMenu');
var sideMenu = requirePO('SideMenu')
var supplierCategory = requirePO('SupplierCategory');
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var oneMonth = requirePO('ProcessMonthlyResults/OneMonth');
var threeMonth = requirePO('ProcessMonthlyResults/ThreeMonth');
var sixMonth = requirePO('ProcessMonthlyResults/SixMonth');
var twelveMonth = requirePO('ProcessMonthlyResults/TwelveMonth');
var list = requirePO('SupplierCategory/List');
var blendedRating = requirePO('SupplierCategory/BlendedRating');

try {
    var data = require(datapath + dataSet + '.module');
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

            sideMenu.processMonthlyResultsLink.click();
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
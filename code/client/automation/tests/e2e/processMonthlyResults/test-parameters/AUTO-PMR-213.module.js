'use strict';
var testId = 'AUTO-PMR-213';
var dataSet = 'PMR001';
var since = require('jasmine2-custom-message');
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var topMenu = require('../../../../page-objects/TopMenu.js')
var sideMenu = require('../../../../page-objects/SideMenu.js')
var supplierCategory = require('../../../../page-objects/SupplierCategory.js');
var list = require('../../../../page-objects/SupplierCategory/List.js');
var blendedRating = require('../../../../page-objects/SupplierCategory/BlendedRating.js');

try {
    var data = require(datapath + dataSet + '.module.js');
module.exports = {
    id: testId,
    title: 'The Application shall ensure that all weights defined add up to 100 for computing blended ratings.',
    dataSet: dataSet,
    input: data.input,
    requirements: ['SM-REQ-127'],
    runTest: function() {
        this.testFunction();
        // this.reset();
    },
    testFunction: function() {
		topMenu.select('supplierCategoryLink');
        browser.wait(supplierCategory.scope.isPresent(), 5000);
		list.selectSupplierCategory(data.expected.supplier.category);
		supplierCategory.blendedRatingTab.click();

		var deliveryFieldsToSum = ['deliveryReceivingWeightField','deliveryPoLineWeightField'];
		var qualityFieldsToSum = ['qualityQualitativeWeightField','qualityRiQualityRatingWeightField','qualityFinalNcRatingWeightField','qualityFinalCaRatingWeightField','qualityDpmoRatingWeightField'];
		var overallFieldsToSum = ['overallReceivingWeightField','overallPoLineWeightField','overallQualitativeWeightField','overallRiQualityRatingWeightField','overallFinalNcRatingWeightField','overallFinalCaRatingWeightField','overallDpmoRatingWeightField'];
		var expectedSum = 100;

		var sections = ['delivery','quality','overall'];
		var tabStr = 'blendedRating.'

		sections.forEach(function(section) {
			var sectionSum = 0;
			var sectionStr = section + 'FieldsToSum';
			var fieldsToSum = eval(sectionStr);
			var totalStr = tabStr + section + 'TotalWeightField';
			var totalField = eval(totalStr);
			since(totalStr + ': #{message}').expect(totalField.getAttribute('value')).toBe(expectedSum.toString());
			fieldsToSum.forEach(function(field, fieldIndex) {
				var fieldStr = tabStr + field;
				var elem = eval(fieldStr);
				elem.getAttribute('value').then(function(value) {  
					sectionSum += parseInt(value);
				}).then(function() {
					if(fieldIndex == (fieldsToSum.length-1)) {
                        since('Sum of ' + section + ' fields: #{message}').expect(sectionSum).toBe(expectedSum);
                        since('Sum of ' + section + ' was greater than ' + expectedSum).expect(sectionSum > expectedSum).toBe(false);
					}
				});
			});
		});
    },
    reset: function() {
        sideMenu.processMonthlyResultsLink.click();
        browser.wait(supplierCategory.unsavedChangesModal.isPresent(), 5000).then(function() {
            supplierCategory.unsavedChangesModalNoButton.click();
        }).then(function() {
            browser.wait(processMonthlyResults.scope.isPresent(), 5000).then(function() {
                processMonthlyResults.enterData(data.input);
                processMonthlyResults.calculateButton.click();
            });
        });
    }
}
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
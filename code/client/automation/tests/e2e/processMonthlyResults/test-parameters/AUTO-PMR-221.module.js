'use strict';
var testId = 'AUTO-PMR-212';
var dataSet = 'PMR001';
var since = require('jasmine2-custom-message');
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var topMenu = require('../../../../page-objects/TopMenu.js')
var sideMenu = require('../../../../page-objects/SideMenu.js')
var processMonthlyResults = require('../../../../page-objects/ProcessMonthlyResults.js');
var supplierCategory = require('../../../../page-objects/SupplierCategory.js');
var list = require('../../../../page-objects/SupplierCategory/List.js');
var blendedRating = require('../../../../page-objects/SupplierCategory/BlendedRating.js');

try {
    var data = require(datapath + dataSet + '.module.js');
module.exports = {
    id: testId,
    title: 'The Application shall allow the internal user to indicate the measures that go in blended ratings.',
    dataSet: dataSet,
    input: data.input,
    requirements: ['SM-REQ-126'],
    runTest: function() {
        this.testFunction();
        this.reset();
    },
    testFunction: function() {
		topMenu.select('supplierCategoryLink');
		browser.wait(supplierCategory.scope.isPresent(), 5000);
		list.selectSupplierCategory(data.expected.supplier.category);
		supplierCategory.blendedRatingTab.click();

		var originalValues = {
			'deliveryReceivingWeightField': '',
			'deliveryPoLineWeightField': '',
			'qualityQualitativeWeightField': '',
			'qualityRiQualityRatingWeightField': '',
			'qualityFinalNcRatingWeightField': '',
			'qualityFinalCaRatingWeightField': '',
			'qualityDpmoRatingWeightField': '',
			'overallReceivingWeightField': '',
			'overallPoLineWeightField': '',
			'overallQualitativeWeightField': '',
			'overallRiQualityRatingWeightField': '',
			'overallFinalNcRatingWeightField': '',
			'overallFinalCaRatingWeightField': '',
			'overallDpmoRatingWeightField': ''
		};

		var fieldsToCheck = Object.keys(originalValues);
		var testStrA = '15';
		var testStrB = '5';

		fieldsToCheck.forEach(function(field) {
			var fieldStr = 'blendedRating.' + field;
			var elem = eval(fieldStr);
			elem.getAttribute('value').then(function(originalValue) {  
				originalValues[field] = originalValue;
				if(originalValue == testStrB) {
					elem.click().clear().sendKeys(testStrA).then(function() {
						since(fieldStr + ' should be \'#{expected}\', but it\'s \'#{actual}\'').expect(elem.getAttribute('value')).toBe(testStrA);
						since(fieldStr + ' should be \'#{expected}\', but it\'s \'#{actual}\'').expect(elem.getAttribute('value')).not.toBe(originalValue);
					});
				} else {
					elem.click().clear().sendKeys(testStrB).then(function() {
						since(fieldStr + ' should be \'#{expected}\', but it\'s \'#{actual}\'').expect(elem.getAttribute('value')).toBe(testStrB);
						since(fieldStr + ' should be \'#{expected}\', but it\'s \'#{actual}\'').expect(elem.getAttribute('value')).not.toBe(originalValue);
					});
				}
			});
		});
    },
    reset: function() {
        sideMenu.supplierMasterLink.click();
        browser.wait(supplierCategory.unsavedChangesModal.isPresent(), 5000).then(function() {
            supplierCategory.unsavedChangesModalNoButton.click();
        }).then(function() {
            browser.wait(supplierMaster.scope.isPresent(), 5000);
        });
    }
}
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
'use strict';
var testId = 'AUTO-PMR-224';
var dataSet = 'PMR001';
var since = require('jasmine2-custom-message');
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var topMenu = require('../../../../page-objects/TopMenu.js')
var supplierCategory = require('../../../../page-objects/SupplierCategory.js');
var list = require('../../../../page-objects/SupplierCategory/List.js');
var comments = require('../../../../page-objects/SupplierCategory/Comments.js');
var general = require('../../../../page-objects/SupplierCategory/General.js');
var blendedRating = require('../../../../page-objects/SupplierCategory/BlendedRating.js');
var em = require('../../../../page-objects/Modals/ErrorModal.js');

try {
    var data = require(datapath + dataSet + '.module.js');
module.exports = {
    id: testId,
    title: 'The Application shall allow internal user to save if total for Quality Setting is 100.',
    dataSet: dataSet,
    input: data.input,
    requirements: ['SM-REQ-137'],
    runTest: function() {
        this.testFunction();
    },
    testFunction: function() {
        //Read in original values; tried to put this in a setup() function, but ran into scope issues with the this.originalValues...
        topMenu.select('supplierCategoryLink');
        browser.wait(supplierCategory.scope.isPresent(), 5000);
		list.selectSupplierCategory(data.expected.supplier.category);
        supplierCategory.blendedRatingTab.click();
        
        var originalValues = {
            'qualityQualitativeWeightField': '',
            'qualityRiQualityRatingWeightField': '',
            'qualityFinalNcRatingWeightField': '',
            'qualityFinalCaRatingWeightField': '',
            'qualityDpmoRatingWeightField': ''
        };

        var fieldsToCheck = Object.keys(originalValues);

        fieldsToCheck.forEach(function(field) {
            var fieldStr = 'blendedRating.' + field;
            var elem = eval(fieldStr);
            elem.getAttribute('value').then(function(originalValue) {  
                originalValues[field] = originalValue;
            });
        });

        //Start of actual test:
		expect(blendedRating.sumSection('quality')).toBe(100);
		var qualitativeWeight = 27;
        var riQualityRatingWeight = 8;
        var finalNcRatingWeight = 3;
        var finalCaRatingWeight = 39;
        var dpmoRatingWeight = 77;
        var expectedSum = qualitativeWeight + riQualityRatingWeight + finalNcRatingWeight + finalCaRatingWeight + dpmoRatingWeight;

		blendedRating.qualityQualitativeWeightField.click().clear().sendKeys(qualitativeWeight);
        blendedRating.qualityRiQualityRatingWeightField.click().clear().sendKeys(riQualityRatingWeight);
        blendedRating.qualityFinalNcRatingWeightField.click().clear().sendKeys(finalNcRatingWeight);
		blendedRating.qualityFinalCaRatingWeightField.click().clear().sendKeys(finalCaRatingWeight);
		blendedRating.qualityDpmoRatingWeightField.click().clear().sendKeys(dpmoRatingWeight);

		expect(blendedRating.sumSection('quality')).toBe(expectedSum);

		supplierCategory.commentsTab.click();
		comments.saveButton.click().then(function() {
			since('Error message did not display when total was not 100.').expect(em.scope.isPresent()).toBeTruthy();
			expect(em.getError()).toBe(blendedRating.invalidQualityTotalMessage);
			em.okButton.click();
		}).then(function() {
			expect(blendedRating.scope.isPresent()).toBeTruthy();
            qualitativeWeight = 17;
            riQualityRatingWeight = 13;
            finalNcRatingWeight = 31;
            finalCaRatingWeight = 22;
            dpmoRatingWeight = 17;
            expectedSum = qualitativeWeight + riQualityRatingWeight + finalNcRatingWeight + finalCaRatingWeight + dpmoRatingWeight;
    
            blendedRating.qualityQualitativeWeightField.click().clear().sendKeys(qualitativeWeight);
            blendedRating.qualityRiQualityRatingWeightField.click().clear().sendKeys(riQualityRatingWeight);
            blendedRating.qualityFinalNcRatingWeightField.click().clear().sendKeys(finalNcRatingWeight);
            blendedRating.qualityFinalCaRatingWeightField.click().clear().sendKeys(finalCaRatingWeight);
            blendedRating.qualityDpmoRatingWeightField.click().clear().sendKeys(dpmoRatingWeight);
    
            expect(blendedRating.sumSection('quality')).toBe(expectedSum);
			supplierCategory.commentsTab.click();
			comments.saveButton.click().then(function() {
				browser.wait(list.scope.isPresent(), 10000);
				list.selectSupplierCategory(data.expected.supplier.category);
				browser.wait(general.scope.isPresent(), 10000).then(function() {
					supplierCategory.blendedRatingTab.click();
					expect(blendedRating.sumSection('quality')).toBe(100);
					expect(blendedRating.qualityQualitativeWeightField.getAttribute('value')).toBe(qualitativeWeight.toString());
					expect(blendedRating.qualityRiQualityRatingWeightField.getAttribute('value')).toBe(riQualityRatingWeight.toString());
					expect(blendedRating.qualityFinalNcRatingWeightField.getAttribute('value')).toBe(finalNcRatingWeight.toString());
					expect(blendedRating.qualityFinalCaRatingWeightField.getAttribute('value')).toBe(finalCaRatingWeight.toString());
					expect(blendedRating.qualityDpmoRatingWeightField.getAttribute('value')).toBe(dpmoRatingWeight.toString());
				});
			});
		}).then(function() {
            fieldsToCheck.forEach(function(field) {
                var fieldStr = 'blendedRating.' + field;
                var elem = eval(fieldStr);
                elem.click().clear().sendKeys(originalValues[field]);
            });
    
            supplierCategory.commentsTab.click();
            comments.saveButton.click();
        });
    }
}
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
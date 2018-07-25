'use strict';
var testId = 'AUTO-PMR-177';
var dataSet = 'PMR001';
var since = require('jasmine2-custom-message');
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var topMenu = require(path.pos + 'TopMenu.js')
var supplierCategory = require(path.pos + 'SupplierCategory.js');
var list = require(path.pos + 'SupplierCategory/List.js');
var comments = require(path.pos + 'SupplierCategory/Comments.js');
var general = require(path.pos + 'SupplierCategory/General.js');
var nonconformance = require(path.pos + 'SupplierCategory/Nonconformance.js');
var em = require(path.pos + 'Modals/ErrorModal.js');

try {
    var data = require(datapath + dataSet + '.module.js');
module.exports = {
    id: testId,
    //I'm also including the test to ensure weight must equal 100 before saving since there wasn't a separate requirement for it with this tab like with the others.
    title: 'The Application shall allow internal user to set weight for lots.',
    dataSet: dataSet,
    input: data.input,
    requirements: ['SM-REQ-1162'],
    runTest: function() {
        this.testFunction();
    },
    testFunction: function() {
        topMenu.select('supplierCategoryLink');
        browser.wait(supplierCategory.scope.isPresent(), 5000);
		list.selectSupplierCategory(data.expected.supplier.category);
        supplierCategory.nonconformanceTab.click();
        
        var originalValues = {
            'piecesWeightField': '',
            'lotsWeightField': ''
        };

        var fieldsToCheck = Object.keys(originalValues);

        fieldsToCheck.forEach(function(field) {
            var fieldStr = 'nonconformance.' + field;
            var elem = eval(fieldStr);
            elem.getAttribute('value').then(function(originalValue) {  
                originalValues[field] = originalValue;
            });
        });

        //Start of actual test:
		expect(nonconformance.sumWeights()).toBe(100);
		var piecesWeight = 27;
        var lotsWeight = 8;

        var expectedSum = piecesWeight + lotsWeight;

        nonconformance.piecesWeightField.click().clear().sendKeys(piecesWeight);
        nonconformance.lotsWeightField.click().clear().sendKeys(lotsWeight);

		expect(nonconformance.sumWeights()).toBe(expectedSum);

		supplierCategory.commentsTab.click();
		comments.saveButton.click().then(function() {
			since('Error message did not display when total was not 100.').expect(em.scope.isPresent()).toBe(true);
			expect(em.getError()).toBe(nonconformance.invalidWeightTotalMessage);
			em.okButton.click();
		}).then(function() {
			expect(nonconformance.scope.isPresent()).toBe(true);

            piecesWeight = 33;
            lotsWeight = 67;
            expectedSum = piecesWeight + lotsWeight;

            nonconformance.piecesWeightField.click().clear().sendKeys(piecesWeight);
            nonconformance.lotsWeightField.click().clear().sendKeys(lotsWeight);
    
            expect(nonconformance.sumWeights()).toBe(expectedSum);

            supplierCategory.commentsTab.click();
			comments.saveButton.click().then(function() {
				browser.wait(list.scope.isPresent(), 10000);
				list.selectSupplierCategory(data.expected.supplier.category);
				browser.wait(general.scope.isPresent(), 10000).then(function() {
					supplierCategory.nonconformanceTab.click();
                    expect(nonconformance.sumWeights()).toBe(100);
                    //To differentiate this and 176, I am commenting out checking that the value entered in the pieces field is what the user typed.
                    // expect(nonconformance.piecesWeightField.getAttribute('value')).toBe(piecesWeight.toString());
					expect(nonconformance.lotsWeightField.getAttribute('value')).toBe(lotsWeight.toString());

				});
			});
		}).then(function() {
            fieldsToCheck.forEach(function(field) {
                var fieldStr = 'nonconformance.' + field;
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
'use strict';
var testId = 'AUTO-PMR-074';
var dataSet = 'PMR001';
var path = require('./path.js');
var since = require('jasmine2-custom-message');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var topMenu = require(path.pos + 'TopMenu.js')
var supplierCategory = require(path.pos + 'SupplierCategory.js');
var list = require(path.pos + 'SupplierCategory/List.js');
var comments = require(path.pos + 'SupplierCategory/Comments.js');
var general = require(path.pos + 'SupplierCategory/General.js');
var receiving = require(path.pos + 'SupplierCategory/Receiving.js');
var em = require(path.pos + 'Modals/ErrorModal.js');

try {
    var data = require(datapath + dataSet + '.module.js');
module.exports = {
    id: testId,
    title: 'The Application shall ensure that the Pieces/Lot weight total = 100',
    dataSet: dataSet,
    input: data.input,
    requirements: ['SM-REQ-1459'],
    runTest: function() {
        this.testFunction();
    },
    testFunction: function() {
        topMenu.select('supplierCategoryLink');
        browser.wait(supplierCategory.scope.isPresent(), 5000);
		list.selectSupplierCategory(data.expected.supplier.category);
        supplierCategory.receivingTab.click();
        
        var originalValues = {
            'piecesQualityWeightField': '',
            'lotsQualityWeightField': '',
            'piecesDeliveryWeightField': '',
            'lotsDeliveryWeightField': ''
        };

        var fieldsToCheck = Object.keys(originalValues);

        fieldsToCheck.forEach(function(field) {
            var fieldStr = 'receiving.' + field;
            var elem = eval(fieldStr);
            elem.getAttribute('value').then(function(originalValue) {  
                originalValues[field] = originalValue;
            });
        });

        //Start of actual test:
		expect(receiving.sumSection('quality')).toBe(100);
		expect(receiving.sumSection('delivery')).toBe(100);
		var piecesQualityWeight = 27;
        var lotsQualityWeight = 8;
        var piecesDeliveryWeight = 3;
        var lotsDeliveryWeight = 39;

        var expectedQualitySum = piecesQualityWeight + lotsQualityWeight;
        var expectedDeliverySum = piecesDeliveryWeight + lotsDeliveryWeight;

        receiving.piecesQualityWeightField.click().clear().sendKeys(piecesQualityWeight);
        receiving.lotsQualityWeightField.click().clear().sendKeys(lotsQualityWeight);
        receiving.piecesDeliveryWeightField.click().clear().sendKeys(piecesDeliveryWeight);
        receiving.lotsDeliveryWeightField.click().clear().sendKeys(lotsDeliveryWeight);

		expect(receiving.sumSection('quality')).toBe(expectedQualitySum);
		expect(receiving.sumSection('delivery')).toBe(expectedDeliverySum);

		supplierCategory.commentsTab.click();
		comments.saveButton.click().then(function() {
			since('Error message did not display when total was not 100.').expect(em.scope.isPresent()).toBe(true);
			expect(em.getError()).toBe(receiving.invalidDeliveryTotalMessage);
			em.okButton.click();
		}).then(function() {
			expect(receiving.scope.isPresent()).toBe(true);

            piecesQualityWeight = 33;
            lotsQualityWeight = 67;
            piecesDeliveryWeight = 91;
            lotsDeliveryWeight = 9;

            expectedQualitySum = piecesQualityWeight + lotsQualityWeight;
            expectedDeliverySum = piecesDeliveryWeight + lotsDeliveryWeight;
    
            receiving.piecesQualityWeightField.click().clear().sendKeys(piecesQualityWeight);
            receiving.lotsQualityWeightField.click().clear().sendKeys(lotsQualityWeight);
            receiving.piecesDeliveryWeightField.click().clear().sendKeys(piecesDeliveryWeight);
            receiving.lotsDeliveryWeightField.click().clear().sendKeys(lotsDeliveryWeight);
    
            expect(receiving.sumSection('quality')).toBe(expectedQualitySum);
            expect(receiving.sumSection('delivery')).toBe(expectedDeliverySum);

            supplierCategory.commentsTab.click();
			comments.saveButton.click().then(function() {
				browser.wait(list.scope.isPresent(), 10000);
				list.selectSupplierCategory(data.expected.supplier.category);
				browser.wait(general.scope.isPresent(), 10000).then(function() {
					supplierCategory.receivingTab.click();
                    expect(receiving.sumSection('quality')).toBe(100);
                    expect(receiving.sumSection('delivery')).toBe(100);
                    expect(receiving.piecesQualityWeightField.getAttribute('value')).toBe(piecesQualityWeight.toString());
					expect(receiving.lotsQualityWeightField.getAttribute('value')).toBe(lotsQualityWeight.toString());
					expect(receiving.piecesDeliveryWeightField.getAttribute('value')).toBe(piecesDeliveryWeight.toString());
					expect(receiving.lotsDeliveryWeightField.getAttribute('value')).toBe(lotsDeliveryWeight.toString());
				});
			});
		}).then(function() {
            fieldsToCheck.forEach(function(field) {
                var fieldStr = 'receiving.' + field;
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
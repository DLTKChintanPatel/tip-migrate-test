'use strict';
var testId = 'AUTO-PMR-072';
var dataSet = 'PMR001';
var path = require('./path.js');
var since = require('jasmine2-custom-message');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var topMenu = require(path.pos + 'TopMenu.js')
var sideMenu = require(path.pos + 'SideMenu.js')
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var supplierCategory = require(path.pos + 'SupplierCategory.js');
var supplierMaster = require(path.pos + 'SupplierMaster.js');
var list = require(path.pos + 'SupplierCategory/List.js');
var receiving = require(path.pos + 'SupplierCategory/Receiving.js');

try {
    var data = require(datapath + dataSet + '.module.js');
module.exports = {
    id: testId,
    title: 'The Application shall allow internal user to set weight for pieces.',
    dataSet: dataSet,
    input: data.input,
    requirements: ['SM-REQ-1141'],
    runTest: function() {
        this.testFunction();
        this.reset();
    },
    testFunction: function() {
		topMenu.select('supplierCategoryLink');
		browser.wait(supplierCategory.scope.isPresent(), 5000);
		list.selectSupplierCategory(data.expected.supplier.category);
		supplierCategory.receivingTab.click();

		var originalValues = {
			'piecesQualityWeightField': '',
			'piecesDeliveryWeightField': ''
		};

		var fieldsToCheck = Object.keys(originalValues);
		var testStrA = '15';
		var testStrB = '5';

		fieldsToCheck.forEach(function(field) {
			var fieldStr = 'receiving.' + field;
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
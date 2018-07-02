'use strict';
var testId = 'AUTO-PMR-141';
var dataSet = 'PMR001';
var datapath = '../../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var topMenu = require('../../../../page-objects/TopMenu.js')
var supplierCategory = require('../../../../page-objects/SupplierCategory.js');
var processMonthlyResults = require('../../../../page-objects/ProcessMonthlyResults.js');
var poDelivery = require('../../../../page-objects/ProcessMonthlyResults/PODelivery.js');
var list = require('../../../../page-objects/SupplierCategory/List.js');
var po = require('../../../../page-objects/SupplierCategory/PO.js');
var comments = require('../../../../page-objects/SupplierCategory/Comments.js');

try {
    var data = require(datapath + dataSet + '.module.js');
module.exports = {
    id: testId,
    title: 'The Application shall allow user to set PO allowable days early when rate method is window.',
    dataSet: dataSet,
    input: data.input,
    requirements: ['SM-REQ-1151'],
    runTest: function() {
        this.setup();
        this.testFunction();
        this.reset();
    },
    setup: function() {
        //Do nothing
    },
    testFunction: function() {
		var oldAllowableDaysEarly = 'not set';
        var newAllowableDaysEarly = 'not set';

		topMenu.select('supplierCategoryLink');
		list.selectSupplierCategory(data.expected.supplier.category);

		supplierCategory.poTab.click();
        po.allowableDaysEarlyField.getAttribute('value').then(function(text) {
			oldAllowableDaysEarly = text;
			// console.log('Set oldAllowableDaysEarly to: ', oldAllowableDaysEarly);
			// console.log('Value pulled from po.allowableDaysEarlyField: ', text);
			// console.log('Type of po.allowableDaysEarlyField: ' + typeof text);
			//The below values are mostly arbitrary; Allowable days early is commonly set to 3, so I am avoiding that number to ensure it actually changes the value.
            if(parseInt(oldAllowableDaysEarly) > 10 || parseInt(oldAllowableDaysEarly) < 4) {
				newAllowableDaysEarly = '4';
				// console.log('Set newAllowableDaysEarly to: ', newAllowableDaysEarly);
                po.allowableDaysEarlyField.click().clear().sendKeys(newAllowableDaysEarly);
            } else {
				newAllowableDaysEarly = (parseInt(oldAllowableDaysEarly) + 1).toString();
				// console.log('Set newAllowableDaysEarly to: ', newAllowableDaysEarly);
                po.allowableDaysEarlyField.click().clear().sendKeys(newAllowableDaysEarly);
            }
        }).then(function() {
			supplierCategory.commentsTab.click();
			comments.saveButton.click();
		}).then(function() {
            processMonthlyResults.goTo();
            processMonthlyResults.enterData(data.input);
			processMonthlyResults.calculateButton.click().then(function() {
                processMonthlyResults.poDeliveryTab.click();
                expect(poDelivery.allowableDaysEarlyField.getAttribute('value')).not.toEqual(oldAllowableDaysEarly);
                expect(poDelivery.allowableDaysEarlyField.getAttribute('value')).toEqual(newAllowableDaysEarly);
			});
        });
    },
    reset: function() {
        topMenu.select('supplierCategoryLink');
        list.selectSupplierCategory(data.expected.supplier.category);
        supplierCategory.poTab.click(); 
        // console.log('Resetting po.allowableDaysEarlyField back to: ' + data.expected.supplierCategory.tabs.po.fields.allowableDaysEarlyField);
        po.allowableDaysEarlyField.click().clear().sendKeys(data.expected.supplierCategory.tabs.po.fields.allowableDaysEarlyField);
        supplierCategory.commentsTab.click();
        comments.saveButton.click();
        processMonthlyResults.goTo();
    }
}
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
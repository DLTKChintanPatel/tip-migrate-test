'use strict';
var testId = 'AUTO-PMR-142';
var dataSet = 'PMR001';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var topMenu = require(path.pos + 'TopMenu.js')
var supplierCategory = require(path.pos + 'SupplierCategory.js');
var sideMenu = require(path.pos + 'SideMenu.js')
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var poDelivery = require(path.pos + 'ProcessMonthlyResults/PODelivery.js');
var list = require(path.pos + 'SupplierCategory/List.js');
var po = require(path.pos + 'SupplierCategory/PO.js');
var comments = require(path.pos + 'SupplierCategory/Comments.js');

try {
    var data = require(datapath + dataSet + '.module.js');
module.exports = {
    id: testId,
    title: 'The Application shall allow user to set PO allowable days late when rate method is window.',
    dataSet: dataSet,
    input: data.input,
    requirements: ['SM-REQ-1152'],
    runTest: function() {
        this.setup();
        this.testFunction();
        this.reset();
    },
    setup: function() {
        //Need to add steps to ensure supplier category is set to what it should be; maybe in main PMR test?
    },
    testFunction: function() {
		var oldAllowableDaysLate = 'not set';
        var newAllowableDaysLate = 'not set';

		topMenu.select('supplierCategoryLink');
		list.selectSupplierCategory(data.expected.supplier.category);

		supplierCategory.poTab.click();
        po.allowableDaysLateField.getAttribute('value').then(function(text) {
			oldAllowableDaysLate = text;
			// console.log('Set oldAllowableDaysLate to: ', oldAllowableDaysLate);
			// console.log('Value pulled from po.allowableDaysLateField: ', text);
			// console.log('Type of po.allowableDaysLateField: ' + typeof text);
			//The below values are mostly arbitrary; Allowable days early is commonly set to 3, so I am avoiding that number to ensure it actually changes the value.
            if(parseInt(oldAllowableDaysLate) > 10 || parseInt(oldAllowableDaysLate) < 4) {
				newAllowableDaysLate = '4';
				// console.log('Set newAllowableDaysLate to: ', newAllowableDaysLate);
                po.allowableDaysLateField.click().clear().sendKeys(newAllowableDaysLate);
            } else {
				newAllowableDaysLate = (parseInt(oldAllowableDaysLate) + 1).toString();
				// console.log('Set newAllowableDaysLate to: ', newAllowableDaysLate);
                po.allowableDaysLateField.click().clear().sendKeys(newAllowableDaysLate);
            }
        }).then(function() {
			supplierCategory.commentsTab.click();
			comments.saveButton.click();
		}).then(function() {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
			processMonthlyResults.calculateButton.click().then(function() {
                processMonthlyResults.poDeliveryTab.click();
                expect(poDelivery.allowableDaysLateField.getAttribute('value')).not.toEqual(oldAllowableDaysLate);
                expect(poDelivery.allowableDaysLateField.getAttribute('value')).toEqual(newAllowableDaysLate);
			});
        });
    },
    reset: function() {
        topMenu.select('supplierCategoryLink');
        list.selectSupplierCategory(data.expected.supplier.category);
        supplierCategory.poTab.click(); 
        // console.log('Resetting po.allowableDaysLateField back to: ' + data.expected.supplierCategory.tabs.po.fields.allowableDaysLateField);
        po.allowableDaysLateField.click().clear().sendKeys(data.expected.supplierCategory.tabs.po.fields.allowableDaysLateField);
        supplierCategory.commentsTab.click();
        comments.saveButton.click();
        sideMenu.processMonthlyResultsLink.click();
    }
}
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
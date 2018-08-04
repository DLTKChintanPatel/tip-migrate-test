'use strict';
var testId = 'AUTO-PMR-142';
var dataSet = 'PMR001';
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var supplierCategory = requirePO('SupplierCategory');
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var poDelivery = requirePO('ProcessMonthlyResults/PODelivery');
var list = requirePO('SupplierCategory/List');
var po = requirePO('SupplierCategory/PO');
var comments = requirePO('SupplierCategory/Comments');

try {
    var data = require(datapath + dataSet + '.module');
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

		go.to(supplierCategory);
		list.selectSupplierCategory(data.expected.supplier.category);

		go.to(po);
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
			go.to(comments);
			comments.saveButton.click();
		}).then(function() {
            go.to(processMonthlyResults);
            processMonthlyResults.enterData(data.input);
			processMonthlyResults.calculateButton.click().then(function() {
                go.to(poDelivery);
                expect(poDelivery.allowableDaysLateField.getAttribute('value')).not.toEqual(oldAllowableDaysLate);
                expect(poDelivery.allowableDaysLateField.getAttribute('value')).toEqual(newAllowableDaysLate);
			});
        });
    },
    reset: function() {
        go.to(supplierCategory);
        list.selectSupplierCategory(data.expected.supplier.category);
        go.to(po); 
        // console.log('Resetting po.allowableDaysLateField back to: ' + data.expected.supplierCategory.tabs.po.fields.allowableDaysLateField);
        po.allowableDaysLateField.click().clear().sendKeys(data.expected.supplierCategory.tabs.po.fields.allowableDaysLateField);
        go.to(comments);
        comments.saveButton.click();
        go.to(processMonthlyResults);
    }
}
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
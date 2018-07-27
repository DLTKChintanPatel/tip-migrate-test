'use strict';
var testId = 'AUTO-PMR-060';
var dataSet = 'PMR001';

var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var c = requireHelper('CommonTools');
var sideMenu = requirePO('SideMenu')
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var receivingDelivery = requirePO('ProcessMonthlyResults/ReceivingDelivery');
var topMenu = requirePO('TopMenu');
var supplierCategory = requirePO('SupplierCategory');
var list = requirePO('SupplierCategory/List');
var receiving = requirePO('SupplierCategory/Receiving');
var comments = requirePO('SupplierCategory/Comments');
try {
    var data = require(datapath + dataSet + '.module');
    module.exports = {
        id: testId,
        title: 'The Application shall calculate a receiving delivery rating using the rate method of window.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-291'],
        // expected: {
        //     processMonthlyResults: {
        //         tabs: {
        //             receivingDelivery: data.expected.processMonthlyResults.tabs.receivingDelivery
        //         }
        //     }
        // },
        runTest: function() {
            this.setup();
            this.testFunction();
            this.reset();
        },
        setup: function() {
            //Go to Supplier Category and change months dropdown to "Active"
            topMenu.select('supplierCategoryLink');
            browser.wait(supplierCategory.scope.isPresent(), 5000);
            list.selectSupplierCategory(data.expected.supplier.category);
            supplierCategory.receivingTab.click();

            receiving.rateMethodDropdown.$('option:checked').getText().then(function(value) {
                if(value.trim() != 'Window') {
                    receiving.rateMethodDropdown.click();
                    c.selectFromDropdown(receiving.rateMethodDropdown,'Window');
                    supplierCategory.commentsTab.click();
                    comments.saveButton.click();
                }
            });
        },
        testFunction: function() {
            //Ensure that entering the data and clicking calculate will work
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
            processMonthlyResults.receivingDeliveryTab.click();
            
            receivingDelivery.riDeliveryRatingField.getAttribute('value').then(function(value) {
                var fieldStr = 'receivingDelivery.riDeliveryRatingField';
                since('typeof parseFloat('+fieldStr + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
                // console.log(fieldStr + ' parseFloat(value): ', parseFloat(value));
                since('isNaN(parseFloat('+ fieldStr +')) returned true.').expect(isNaN(parseFloat(value))).toBe(false);
                since(fieldStr + ' was an empty string.').expect(value).not.toBe('');
                since(fieldStr + ' was an empty string.').expect(value).not.toBe(' ');
                since(fieldStr + '\'s value was falsy.').expect(value).toBeTruthy();
            });
        },
        reset: function() {
            //Reset the months dropdown for the Supplier Category, if necessary
            topMenu.select('supplierCategoryLink');
            browser.wait(supplierCategory.scope.isPresent(), 5000);
            list.selectSupplierCategory(data.expected.supplier.category);
            supplierCategory.receivingTab.click();

                receiving.rateMethodDropdown.$('option:checked').getText().then(function(value) {
                if(value.trim() != data.expected.supplierCategory.tabs.receiving.dropdowns.rateMethodDropdown) {
                    receiving.rateMethodDropdown.click();
                    c.selectFromDropdown(receiving.rateMethodDropdown,data.expected.supplierCategory.tabs.receiving.dropdowns.rateMethodDropdown);
                    supplierCategory.commentsTab.click();
                    comments.saveButton.click();
                }
            });
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
'use strict';
var testId = 'AUTO-PMR-052';
var dataSet = 'PMR001';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var c = require(path.tools + 'CommonTools.js');
var sideMenu = require(path.pos + 'SideMenu.js')
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var receivingDelivery = require(path.pos + 'ProcessMonthlyResults/ReceivingDelivery.js');
var topMenu = require(path.pos + 'TopMenu.js');
var supplierCategory = require(path.pos + 'SupplierCategory.js');
var list = require(path.pos + 'SupplierCategory/List.js');
var general = require(path.pos + 'SupplierCategory/General.js');
var comments = require(path.pos + 'SupplierCategory/Comments.js');

try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = { 
        id: testId,
        title: 'The Application shall allow user to calculate calendar months rating.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-1127'],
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
            supplierCategory.generalTab.click();

            return general.monthsDropdown.$('option:checked').getText().then(function(value) {
                if(value.trim() != 'Calendar') {
                    general.monthsDropdown.click();
                    c.selectFromDropdown(general.monthsDropdown,'Calendar');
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
            supplierCategory.generalTab.click();

            general.monthsDropdown.$('option:checked').getText().then(function(value) {
                if(value.trim() != data.expected.supplierCategory.tabs.general.dropdowns.monthsDropdown) {
                    general.monthsDropdown.click();
                    c.selectFromDropdown(general.monthsDropdown,data.expected.supplierCategory.tabs.general.dropdowns.monthsDropdown);
                    supplierCategory.commentsTab.click();
                    comments.saveButton.click();
                }
            });
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
'use strict';
var testId = 'AUTO-PMR-166'
var dataSet = 'PMR001';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var topMenu = require(path.pos + 'TopMenu.js')
var sideMenu = require(path.pos + 'SideMenu.js')
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var nonconformance = require(path.pos + 'ProcessMonthlyResults/Nonconformance.js');
var supplierCategory = require(path.pos + 'SupplierCategory.js');
var list = require(path.pos + 'SupplierCategory/List.js');
var comments = require(path.pos + 'SupplierCategory/Comments.js');
var scNonconformance = require(path.pos + 'SupplierCategory/Nonconformance.js');

try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall calculate both NC ratings using the Disposition Scale factors if enabled for the reporting periods.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-349'],
        runTest: function() {
            this.setup();
            this.testFunction();
            //If test fails, this isn't running:
            this.reset();
        },
        setup: function() {
            topMenu.select('supplierCategoryLink');
            browser.wait(supplierCategory.scope.isPresent(), 5000);
            list.selectSupplierCategory(data.expected.supplier.category);
            supplierCategory.nonconformanceTab.click();

            scNonconformance.useNcDispositionScaleFactorsCheckbox.getAttribute('checked').then(function(checked) {
                if (checked == 'true') {
                    //Do nothing
                } else {
                    scNonconformance.useNcDispositionScaleFactorsCheckbox.click();
                    supplierCategory.commentsTab.click();
		            comments.saveButton.click();
                }
            });
        },
        testFunction: function() {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
            processMonthlyResults.nonconformanceTab.click();
    
            var fieldStr = 'nonconformance.trueNcRatingField';
            nonconformance.trueNcRatingField.getAttribute('value').then(function(value) {
                since('typeof parseFloat('+fieldStr + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
                since('isNaN(parseFloat('+ fieldStr +')) returned true.').expect(isNaN(parseFloat(value))).toBe(false);
                since(fieldStr + ' was an empty string.').expect(value).not.toBe('');
                since(fieldStr + ' was an empty string.').expect(value).not.toBe(' ');
                since(fieldStr + '\'s value was falsy.').expect(value).toBeTruthy();
            });

            fieldStr = 'nonconformance.finalNcRatingField';
            nonconformance.finalNcRatingField.getAttribute('value').then(function(value) {
                since('typeof parseFloat('+fieldStr + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
                since('isNaN(parseFloat('+ fieldStr +')) returned true.').expect(isNaN(parseFloat(value))).toBe(false);
                since(fieldStr + ' was an empty string.').expect(value).not.toBe('');
                since(fieldStr + ' was an empty string.').expect(value).not.toBe(' ');
                since(fieldStr + '\'s value was falsy.').expect(value).toBeTruthy();
            });
        },
        reset: function() {
            topMenu.select('supplierCategoryLink');
            browser.wait(supplierCategory.scope.isPresent(), 5000);
            list.selectSupplierCategory(data.expected.supplier.category);
            supplierCategory.nonconformanceTab.click();

            scNonconformance.useNcDispositionScaleFactorsCheckbox.getAttribute('checked').then(function(checked) {
                if (checked == data.expected.supplierCategory.tabs.nonconformance.checkboxes.useNcDispositionScaleFactorsCheckbox) {
                    //Do nothing
                } else {
                    scNonconformance.useNcDispositionScaleFactorsCheckbox.click();
                    supplierCategory.commentsTab.click();
		            comments.saveButton.click();
                }
            });
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
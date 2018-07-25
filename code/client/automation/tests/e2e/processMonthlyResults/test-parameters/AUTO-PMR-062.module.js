'use strict';
var testId = 'AUTO-PMR-062';
var dataSet = 'PMR001';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var c = require(path.tools + 'CommonTools.js');
var topMenu = require(path.pos + 'TopMenu.js');
var loginPage = require(path.pos + 'LoginPage.js');
var supplierCategory = require(path.pos + 'SupplierCategory.js');
var list = require(path.pos + 'SupplierCategory/List.js');
var receiving = require(path.pos + 'SupplierCategory/Receiving.js');
var comments = require(path.pos + 'SupplierCategory/Comments.js');
try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'The Application shall allow user to set allowable days early when rate method is window.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-1134'],
        runTest: function() {
            this.setup();
            this.testFunction();
            this.reset();
        },
        setup: function() {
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
            topMenu.logOut();
            browser.waitForAngularEnabled(false);
            loginPage.fullLogin();
        },
        testFunction: function() {
            topMenu.select('supplierCategoryLink');
            browser.wait(supplierCategory.scope.isPresent(), 5000);
            list.selectSupplierCategory(data.expected.supplier.category);
            supplierCategory.receivingTab.click();

            var testStrA = '12';
            var testStrB = '6';
            var fieldStr = 'receiving.allowableDaysEarlyField';
            var newValue = '';
            var originalValue = '';

            receiving.allowableDaysEarlyField.getAttribute('value').then(function(value) {  
                originalValue = value;
                if(value == testStrB) {
                    receiving.allowableDaysEarlyField.click().clear().sendKeys(testStrA);
                    newValue = testStrA;
                } else {
                    receiving.allowableDaysEarlyField.click().clear().sendKeys(testStrB);
                    newValue = testStrB;
                }
            }).then(function() {
                supplierCategory.commentsTab.click();
                comments.saveButton.click();
                topMenu.logOut();
                browser.waitForAngularEnabled(false);
                loginPage.fullLogin();
                topMenu.select('supplierCategoryLink');
                browser.wait(supplierCategory.scope.isPresent(), 5000);
                list.selectSupplierCategory(data.expected.supplier.category);
                supplierCategory.receivingTab.click();
                since(fieldStr + ' should be \'#{expected}\', but it\'s \'#{actual}\'').expect(receiving.allowableDaysEarlyField.getAttribute('value')).toBe(newValue);
                since(fieldStr + ' should be \'#{expected}\', but it\'s \'#{actual}\'').expect(receiving.allowableDaysEarlyField.getAttribute('value')).not.toBe(originalValue);
            });

        },
        reset: function() {
            topMenu.logOut();
            browser.waitForAngularEnabled(false);
            loginPage.fullLogin();
            topMenu.select('supplierCategoryLink');
            browser.wait(supplierCategory.scope.isPresent(), 5000);
            list.selectSupplierCategory(data.expected.supplier.category);
            supplierCategory.receivingTab.click();
            
            receiving.allowableDaysEarlyField.click().clear().sendKeys(data.expected.supplierCategory.tabs.receiving.fields.allowableDaysEarlyField);

            receiving.rateMethodDropdown.$('option:checked').getText().then(function(value) {
                if(value.trim() != data.expected.supplierCategory.tabs.receiving.dropdowns.rateMethodDropdown) {
                    receiving.rateMethodDropdown.click();
                    c.selectFromDropdown(receiving.rateMethodDropdown,data.expected.supplierCategory.tabs.receiving.dropdowns.rateMethodDropdown);
                }
            });

            supplierCategory.commentsTab.click();
            comments.saveButton.click();
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
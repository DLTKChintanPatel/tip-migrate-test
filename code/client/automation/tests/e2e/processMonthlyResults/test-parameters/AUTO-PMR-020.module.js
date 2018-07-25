'use strict';

var testId = 'AUTO-PMR-020';
var dataSet = 'PMR001';
var path = require('./path.js');
var since = require('jasmine2-custom-message');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var sideMenu = require(path.pos + 'SideMenu.js')
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var oneMonth = require(path.pos + 'ProcessMonthlyResults/OneMonth.js');
var threeMonth = require(path.pos + 'ProcessMonthlyResults/ThreeMonth.js');
var sixMonth = require(path.pos + 'ProcessMonthlyResults/SixMonth.js');
var twelveMonth = require(path.pos + 'ProcessMonthlyResults/TwelveMonth.js');
var topMenu = require(path.pos + 'TopMenu.js');
var loginPage = require(path.pos + 'LoginPage.js');
var supplierCategory = require(path.pos + 'SupplierCategory.js');
var list = require(path.pos + 'SupplierCategory/List.js');
var receiving = require(path.pos + 'SupplierCategory/Receiving.js');
var comments = require(path.pos + 'SupplierCategory/Comments.js');
var general = require(path.pos + 'SupplierCategory/General.js');

try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = { 
        id: testId,
        title: 'The Application shall allow internal user to use active months when processing blended ratings for 1,3,6,12 month periods.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-265'],
        runTest: function() {
            this.setup();
            this.testFunction();
            this.reset();
        },
        setup: function() {
            topMenu.select('supplierCategoryLink');
            browser.wait(supplierCategory.scope.isPresent(), 5000);
            list.selectSupplierCategory(data.expected.supplier.category);
            supplierCategory.generalTab.click();
            c.selectFromDropdown(general.monthsDropdown,'Active');
            supplierCategory.commentsTab.click();
            comments.saveButton.click();
        },
        testFunction: function() {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
            
            var tabNames = ['oneMonth','threeMonth','sixMonth','twelveMonth'];
            var oneMonthFields = ['qualityOneMonthField','deliveryOneMonthField','overallOneMonthField'];
            var threeMonthFields = ['qualityThreeMonthField','deliveryThreeMonthField','overallThreeMonthField'];
            var sixMonthFields = ['qualitySixMonthField','deliverySixMonthField','overallSixMonthField'];
            var twelveMonthFields = ['qualityTwelveMonthField','deliveryTwelveMonthField','overallTwelveMonthField'];

            tabNames.forEach(function(tabName) {
                eval(processMonthlyResults[(tabName+'Tab')]).click();
                var fieldsToCheck = eval(tabName + 'Fields');
                fieldsToCheck.forEach(function(field) {
                    var fieldStr = tabName + '.' + field;
                    var elem = eval(fieldStr);
                    elem.getAttribute('value').then(function(value) { 
                        since('typeof parseFloat('+fieldStr + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
                        // console.log(fieldStr + ' parseFloat(value): ', parseFloat(value));
                        since('isNaN(parseFloat('+ fieldStr +')) returned true.').expect(isNaN(parseFloat(value))).toBe(false);
                        since(fieldStr + ' was an empty string.').expect(value).not.toBe('');
                        since(fieldStr + ' was an empty string.').expect(value).not.toBe(' ');
                        since(fieldStr + '\'s value was falsy.').expect(value).toBeTruthy();
                    });
                });
            });
        },
        reset: function() {
            topMenu.select('supplierCategoryLink');
            browser.wait(supplierCategory.scope.isPresent(), 5000);
            list.selectSupplierCategory(data.expected.supplier.category);
            supplierCategory.generalTab.click();
            c.selectFromDropdown(general.monthsDropdown,data.expected.supplierCategory.tabs.general.dropdowns.monthsDropdown);
            supplierCategory.commentsTab.click();
            comments.saveButton.click();
        }
    }
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
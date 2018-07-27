'use strict';
var testId = 'AUTO-PMR-068';
var dataSet = 'PMR001';

var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var sideMenu = requirePO('SideMenu')
var topMenu = requirePO('TopMenu');
var loginPage = requirePO('LoginPage');
var supplierCategory = requirePO('SupplierCategory');
var list = requirePO('SupplierCategory/List');
var receiving = requirePO('SupplierCategory/Receiving');
var comments = requirePO('SupplierCategory/Comments');
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var receivingDelivery = requirePO('ProcessMonthlyResults/ReceivingDelivery');
try {
    var data = require(datapath + dataSet + '.module');
    module.exports = {
        id: testId,
        title: 'The Application shall use the MRP needed date when determining the early/late calculations.',
        dataSet: dataSet,
        input: data.input,
        requirements: ['SM-REQ-1139'],
        runTest: function () {
            this.setup();
            this.testFunction();
            this.reset();
        },
        setup: function () {
            topMenu.select('supplierCategoryLink');
            browser.wait(supplierCategory.scope.isPresent(), 5000);
            list.selectSupplierCategory(data.expected.supplier.category);
            supplierCategory.receivingTab.click();
            receiving.dateMrpNeededCheckbox.click();
            supplierCategory.commentsTab.click();
            comments.saveButton.click();
            topMenu.logOut();
            browser.waitForAngularEnabled(false);
            loginPage.fullLogin();
        },
        testFunction: function () {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();

            var fieldsToCheck = [
                'receivedPiecesField','receivedLotsField',
                'earlyPiecesField','earlyLotsField',
                'latePiecesField','lateLotsField',
                'percentOnTimePiecesField','percentOnTimeLotsField',
                'percentEarlyPiecesField','percentEarlyLotsField',
                'percentLatePiecesField','percentLateLotsField'];

            fieldsToCheck.forEach(function(field) {
                var fieldStr = 'receivingDelivery.' + field;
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
        },
        reset: function () {
            topMenu.logOut();
            browser.waitForAngularEnabled(false);
            loginPage.fullLogin();
            topMenu.select('supplierCategoryLink');
            browser.wait(supplierCategory.scope.isPresent(), 5000);
            list.selectSupplierCategory(data.expected.supplier.category);
            supplierCategory.receivingTab.click();
            if (data.expected.supplierCategory.tabs.receiving.checkboxes.dateScheduledCheckbox == 'true') {
                receiving.dateScheduledCheckbox.click();
            } else if (data.expected.supplierCategory.tabs.receiving.checkboxes.datePromisedCheckbox == 'true') {
                receiving.datePromisedCheckbox.click();
            } else if (data.expected.supplierCategory.tabs.receiving.checkboxes.dateMrpNeededCheckbox == 'true') {
                receiving.dateMrpNeededCheckbox.click();
            }
            supplierCategory.commentsTab.click();
            comments.saveButton.click();
        }
    }
} catch (e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}

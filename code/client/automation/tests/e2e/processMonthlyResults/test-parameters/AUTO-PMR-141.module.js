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
    expected: {
        processMonthlyResults: {
            tabs: {
                poDelivery: {
                }
            }
        }
    },
    changed: {
        oldAllowableDaysEarly: 'not set',
        newAllowableDaysEarly: 'not set'
    },
    runTest: function() {
        this.setup();
        this.testFunction();
        this.reset();
    },
    setup: function() {
        //Do nothing
    },
    testFunction: function() {
        var oldAllowableDaysEarly = this.changed.oldAllowableDaysEarly;
        var newAllowableDaysEarly = this.changed.newAllowableDaysEarly;
        topMenu.select('supplierCategoryLink');
        //Need to dynamically get supplier category from dataset:
        list.selectSupplierCategory('DEFAULT');
        supplierCategory.poTab.click();
        po.allowableDaysEarlyField.getAttribute('value').then(function(text) {
            oldAllowableDaysEarly = text.toString();
            console.log('oldAllowableDaysEarly: ', oldAllowableDaysEarly);
            if(text.toString() == '3') {
                newAllowableDaysEarly = '5';
                console.log('newAllowableDaysEarly: ', newAllowableDaysEarly);
                po.allowableDaysEarlyField.click().clear().sendKeys(5);
            } else {
                newAllowableDaysEarly = '3';
                console.log('newAllowableDaysEarly: ', newAllowableDaysEarly);
                po.allowableDaysEarlyField.click().clear().sendKeys(3);
            }
        });
        supplierCategory.commentsTab.click();
        comments.saveButton.click();
        processMonthlyResults.goTo();
        processMonthlyResults.enterData(this.input);
        processMonthlyResults.calculateButton.click();
        processMonthlyResults.poDeliveryTab.click();
        expect(poDelivery.allowableDaysEarlyField.getAttribute('value')).not.toEqual(oldAllowableDaysEarly);
        this.changed.oldAllowableDaysEarly = oldAllowableDaysEarly;
        this.changed.newAllowableDaysEarly = newAllowableDaysEarly;
    },
    reset: function() {
        topMenu.select('supplierCategoryLink');
        list.selectSupplierCategory('DEFAULT');
        supplierCategory.poTab.click(); 
        po.allowableDaysEarlyField.click().clear().sendKeys(this.changed.oldAllowableDaysEarly);
        supplierCategory.commentsTab.click();
        comments.saveButton.click();
        processMonthlyResults.goTo();
    }
}
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
'use strict';
var testId = 'AUTO-PMR-145';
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
    title: 'The Application shall use the Date Type setup parameter (Date Scheduled, Date Orginally Promised or Date MRP Needed) when determining the early/late calculations.',
    dataSet: dataSet,
    input: data.input,
    requirements: ['SM-REQ-330'],
    runTest: function() {
        this.setup();
        this.testFunction();
        this.reset();
    },
    setup: function() {
        //Need to add steps to ensure supplier category is set to what it should be; maybe in main PMR test?
    },
    testFunction: function() {
        var checkboxes = ['dateScheduled','datePromised','dateMrpNeeded'];
        
        checkboxes.forEach(function(item) {
            topMenu.select('supplierCategoryLink');
            list.selectSupplierCategory(data.expected.supplier.category);
            supplierCategory.poTab.click();
            var checkbox = eval('po.'+ item + 'Checkbox');
            checkbox.click();
            supplierCategory.commentsTab.click();
            comments.saveButton.click();
            processMonthlyResults.goTo();
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
            processMonthlyResults.poDeliveryTab.click();
            var radio = eval('poDelivery.' + item + 'Radio');
            expect(radio.getAttribute('checked')).toEqual('true');
        });
    },
    reset: function() {
        topMenu.select('supplierCategoryLink');
        list.selectSupplierCategory(data.expected.supplier.category);
        supplierCategory.poTab.click(); 
        if(data.expected.supplierCategory.tabs.po.checkboxes.dateScheduledCheckbox == 'true') { po.dateScheduledCheckbox.click(); }
        else if(data.expected.supplierCategory.tabs.po.checkboxes.datePromisedCheckbox == 'true') { po.datePromisedCheckbox.click(); }
        else if(data.expected.supplierCategory.tabs.po.checkboxes.dateMrpNeededCheckbox == 'true') { po.dateMrpNeededCheckbox.click(); }
        supplierCategory.commentsTab.click();
        comments.saveButton.click();
        processMonthlyResults.goTo();
    }
}
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
'use strict';
var testId = 'AUTO-PMR-145';
var dataSet = 'PMR001';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var topMenu = require(path.pos + 'TopMenu.js')
var sideMenu = require(path.pos + 'SideMenu.js')
var supplierCategory = require(path.pos + 'SupplierCategory.js');
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var poDelivery = require(path.pos + 'ProcessMonthlyResults/PODelivery.js');
var list = require(path.pos + 'SupplierCategory/List.js');
var po = require(path.pos + 'SupplierCategory/PO.js');
var comments = require(path.pos + 'SupplierCategory/Comments.js');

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
            sideMenu.processMonthlyResultsLink.click();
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
        sideMenu.processMonthlyResultsLink.click();
    }
}
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
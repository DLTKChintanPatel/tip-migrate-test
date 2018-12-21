'use strict';
var testId = 'AUTO-PMR-145';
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
            go.to(supplierCategory);
            list.selectSupplierCategory(data.expected.supplier.category);
            go.to(po);
            var checkbox = eval('po.'+ item + 'Checkbox');
            checkbox.click();
            go.to(comments);
            comments.saveButton.click();
            go.to(processMonthlyResults);
            processMonthlyResults.enterData(data.input);
            processMonthlyResults.calculateButton.click();
            go.to(poDelivery);
            var radio = eval('poDelivery.' + item + 'Radio');
            expect(radio.getAttribute('checked')).toEqual('true');
        });
    },
    reset: function() {
        go.to(supplierCategory);
        list.selectSupplierCategory(data.expected.supplier.category);
        go.to(po); 
        if(data.expected.supplierCategory.tabs.po.checkboxes.dateScheduledCheckbox == 'true') { po.dateScheduledCheckbox.click(); }
        else if(data.expected.supplierCategory.tabs.po.checkboxes.datePromisedCheckbox == 'true') { po.datePromisedCheckbox.click(); }
        else if(data.expected.supplierCategory.tabs.po.checkboxes.dateMrpNeededCheckbox == 'true') { po.dateMrpNeededCheckbox.click(); }
        go.to(comments);
        comments.saveButton.click();
        go.to(processMonthlyResults);
    }
}
} catch(e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}
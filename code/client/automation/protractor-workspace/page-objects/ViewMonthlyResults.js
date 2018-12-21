'use strict';
var supplierManagement = requirePO('MegaMenu/Modals/SupplierManagement');
var ViewMonthlyResults = function() {
    var self = this;
    self.parent = supplierManagement;
    self.name = 'ViewMonthlyResults';
    self.url = browser.params.baseUrl + browser.params.appUrl + 'suppliermanagement/viewmonthlyresults/';
    self.scope = $('viewmonthlyresults');
    self.link = self.parent.viewMonthlyResultsLink;

    //Header
    self.supplierIdField = self.scope.$('input#supplier');
    self.supplierNameField = self.scope.$('input#supplierName');

    //Navigation Buttons
    self.firstSupplierButton = self.scope.$('button[ng-click="vm.moveToFirst()"]');
    self.previousSupplierButton = self.scope.$('button[ng-click="vm.movePrev()"]');
    self.nextSupplierButton = self.scope.$('button[ng-click="vm.moveNext()"]');
    self.lastSupplierButton = self.scope.$('button[ng-click="vm.moveToLast()"]');

    //Tabs
    self.queryTab = self.scope.$('a#tabQuery');
    self.queryUrl = self.url + 'vmrquerybuild';
    self.supplierListTab = self.scope.$('a#tabSupplierGridView');
    self.supplierListUrl = self.url + 'suppliergridview';
    self.bySupplierTab = self.scope.$('tabBySupplier');
    self.bySupplierUrl = self.url + 'bysupplier';
    self.byPartNumberTab = self.scope.$('tabPOLine');
    self.byPartNumberUrl = self.url + 'bypartnumber';
    self.byCommodityCodeTab = self.scope.$('a#tabReceipts');
    self.byCommodityCodeUrl = self.url + 'bycommoditycode';
}
module.exports = new ViewMonthlyResults();
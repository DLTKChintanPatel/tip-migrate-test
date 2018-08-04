//General Tab of Supplier Master page
'use strict';
var supplierMaster = requirePO('SupplierMaster');

var General = function () {
    var self = this;
    self.parent = supplierMaster;
    self.name = self.parent.name + ".General";
    self.link = self.parent.generalTab;
    self.url = self.parent.generalUrl;
    self.scope = self.parent.scope.$('smgeneral');

    //General Tab
    self.supplierField = self.scope.$('input#supplier');
    self.parentSupplierIdField = self.scope.$('input#parentSupplierId');
    self.poYearToDateField = self.scope.$('input#poYearToDate');
    self.supplierNameField = self.scope.$('input#supplierName');
    self.subtierTypeDropdown = self.scope.$('select#subtierType');
    self.paymentYearToDateField = self.scope.$('input#payementYearToDate');
    self.srCategoryDropdown = self.scope.$('select#srCategory');
    self.appliesToFracasCheckbox = self.scope.$('input#appliesToFracas');
    self.previousYearPoTotalField = self.scope.$('input#previousYearPOTotal');
    self.supplierTypeDropdown = self.scope.$('select#supplierType');
    self.supplierLimitedCheckbox = self.scope.$('input#supplierLimitedToToolManufacturing');
    self.lastReceiptField = self.scope.$('input#lastReceipt');
    self.dateSupplierLastLoggedInField = self.scope.$('input#dateLastLogin');
    self.commentsField = self.scope.$('textarea#comments');

    self.saveButton = self.scope.$('button[ng-click="vm.saveData()"]');
    self.cancelButton = self.scope.$('button[ng-click="vm.cancelClick()"]');
};
module.exports = new General();
//History Tab of Supplier Category page
var supplierCategory = require('../SupplierCategory.js');
var History = function () {
    var self = this;
    self.name = "History";
    self.url = '';
    self.scope = supplierCategory.scope.$('div#history');

    self.historyGrid = self.scope.$('div#historyGridContainer');
    self.commentsField = self.scope.$('textarea[ng-model="vm.historyCommentsData"]');
    self.attachmentManagementButton = self.scope.$('button#attachment-management');
        //Note: attachmentManagement is only visible after the user clicks on attachmentManagementButton
        self.attachmentManagement = self.scope.$('fieldset[aria-labelledby="attachment-management"]');
        self.insertFileRadio = self.attachmentManagement.$('input#insert');
        self.removeAttachmentRadio = self.attachmentManagement.$('input#remove');
        self.okButton = self.attachmentManagement.$('button[ng-click="okMaintenanceMenu()"]');
        self.cancelButton = self.attachmentManagement.$('button[ng-click="closeMaintenanceMenu()"]');
    self.attachmentListButton = self.scope.$('button#attachment-list');
};
module.exports = new History();
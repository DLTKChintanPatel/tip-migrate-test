//Receiving Tab of Supplier Category page
var supplierCategory = require('../SupplierCategory.js');
var Comments = function () {
    var self = this;
    self.name = "Comments";
    self.url = '';
    self.scope = supplierCategory.scope.$('div#comments');

    //Comments Tab
    self.commentsField = self.scope.$('textarea[ng-model="vm.comment"]');
    self.attachmentManagementButton = self.scope.$('button#attachment-management');
    self.attachmentListButton = self.scope.$('button#attachment-list');
    self.saveButton = self.scope.$('button[ng-click="vm.isSrSetupReadOnly || vm.validateAndSaveSrCategory()"]');
};
module.exports = new Comments();
//Receiving Tab of Supplier Category page
var supplierCategory = requirePO('SupplierCategory');
var Comments = function () {
    var self = this;
    self.parent = supplierCategory;
    self.name = self.parent.name + ".Comments";
    self.link = self.parent.commentsTab;
    self.url = '';
    self.scope = self.parent.scope.element(by.xpath('//div[contains(@id, "comments") and contains(@style, "display: block;")]'));


    //Comments Tab
    self.commentsField = self.scope.$('textarea[ng-model="vm.comment"]');
    self.attachmentManagementButton = self.scope.$('button#attachment-management');
        //Note: attachmentManagement is only visible after the user clicks on attachmentManagementButton
        self.attachmentManagement = self.scope.$('fieldset[aria-labelledby="attachment-management"]');
        self.insertFileRadio = self.attachmentManagement.$('input#insert');
        self.removeAttachmentRadio = self.attachmentManagement.$('input#remove');
        self.okButton = self.attachmentManagement.$('button[ng-click="okMaintenanceMenu()"]');
        self.cancelButton = self.attachmentManagement.$('button[ng-click="closeMaintenanceMenu()"]');
    self.attachmentListButton = self.scope.$('button#attachment-list');
    self.saveButton = self.scope.$('button[ng-click="vm.isSrSetupReadOnly || vm.validateAndSaveSrCategory()"]');
};
module.exports = new Comments();
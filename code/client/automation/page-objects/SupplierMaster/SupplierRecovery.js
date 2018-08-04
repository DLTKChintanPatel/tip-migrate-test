//Supplier Recovery Tab of Supplier Master page
var supplierMaster = requirePO('SupplierMaster');
var SupplierRecovery = function () {
    var self = this;
    self.parent = supplierMaster;
    self.name = self.parent.name + ".SupplierRecovery";
    self.link = self.parent.supplierRecoveryTab;
    self.url = self.parent.supplierRecoveryUrl;
    self.scope = self.parent.scope.$('smsupplierrecovery');

    self.goToFirstButton = self.scope.$('button[ng-click="vm.clickFirst()"]');
    self.goToPreviousButton = self.scope.$('button[ng-click="vm.clickPrevious()"]');
    self.goToNextButton = self.scope.$('button[ng-click="vm.clickNext()"]');
    self.goToLastButton = self.scope.$('button[ng-click="vm.clickLast()"]');

    self.supplierRecoveryGrid = self.scope.$('tipgrid[results="vm.sqmData"]');

    self.itemSpecificRemarksField = self.scope.$('textarea[ng-model="vm.lineRemarks"]');
    self.itemSpecificRemarksAttachmentBar = self.scope.$('attachmentbar[settings="vm.specificRemarksAttachSettings"]');
};
module.exports = new SupplierRecovery();
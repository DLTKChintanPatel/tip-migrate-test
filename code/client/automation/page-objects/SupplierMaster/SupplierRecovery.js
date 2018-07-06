//Supplier Recovery Tab of Supplier Master page
var supplierMaster = require('../SupplierMaster.js');
var SupplierRecovery = function () {
    var self = this;
    self.name = "SupplierRecovery";
    self.url = supplierMaster.supplierRecoveryUrl;
    self.scope = supplierMaster.scope.$('smsupplierrecovery');

    self.goToFirstButton = self.scope.$('button[ng-click="vm.clickFirst()"]');
    self.goToPreviousButton = self.scope.$('button[ng-click="vm.clickPrevious()"]');
    self.goToNextButton = self.scope.$('button[ng-click="vm.clickNext()"]');
    self.goToLastButton = self.scope.$('button[ng-click="vm.clickLast()"]');

    self.supplierRecoveryGrid = self.scope.$('tipgrid[results="vm.sqmData"]');

    self.itemSpecificRemarksField = self.scope.$('textarea[ng-model="vm.lineRemarks"]');
    self.itemSpecificRemarksAttachmentBar = self.scope.$('attachmentbar[settings="vm.specificRemarksAttachSettings"]');
};
module.exports = new SupplierRecovery();
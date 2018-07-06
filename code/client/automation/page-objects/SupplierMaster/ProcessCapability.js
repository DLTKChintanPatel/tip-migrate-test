//Process Capability Tab of Supplier Master page
var supplierMaster = require('../SupplierMaster.js');
var ProcessCapability = function () {
    var self = this;
    self.name = "ProcessCapability";
    self.url = supplierMaster.processCapabilityUrl;
    self.scope = supplierMaster.scope.$('smprocesscapability');

    self.addButton = self.scope.$('button[ng-click="vm.openProcessCodeSelectGrid()"]');
    self.removeButton = self.scope.$('button[ng-click="vm.clickDelete()"]');

    self.processCapabilityGrid = self.scope.$('tipgrid[gridcontainer="vm.smProcessCapabilityGridContainer"]');

    self.commentsField = self.scope.$('textarea[ng-model="vm.commentsText"]');
    self.commentsAttachmentBar = self.scope.$('attachmentbar[settings="vm.commentAttachSettings"]');

    self.saveButton = self.scope.$('button[ng-click="vm.saveProcessCapability()"]');
    self.cancelButton = self.scope.$('button[ng-click="vm.cancelProcessCapability()"]');
};
module.exports = new ProcessCapability();
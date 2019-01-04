//Process Capability Tab of Supplier Master page
var supplierMaster = requirePO('SupplierMaster');
var ProcessCapability = function () {
    var self = this;
    self.parent = supplierMaster;
    self.name = self.parent.name + ".ProcessCapability";
    self.link = self.parent.processCapabilityTab;
    self.url = self.parent.processCapabilityUrl;
    self.scope = self.parent.scope.$('smprocesscapability');

    self.addButton = self.scope.$('button[ng-click="vm.openProcessCodeSelectGrid()"]');
    self.removeButton = self.scope.$('button[ng-click="vm.clickDelete()"]');

    self.processCapabilityGrid = self.scope.$('tipgrid[gridcontainer="vm.smProcessCapabilityGridContainer"]');

    self.commentsField = self.scope.$('textarea[ng-model="vm.commentsText"]');
    self.commentsAttachmentBar = self.scope.$('attachmentbar[settings="vm.commentAttachSettings"]');

    self.saveButton = self.scope.$('button[ng-click="vm.saveProcessCapability()"]');
    self.cancelButton = self.scope.$('button[ng-click="vm.cancelProcessCapability()"]');
};
module.exports = new ProcessCapability();
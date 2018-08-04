//Status Update Tab of Supplier Master page
var supplierMaster = requirePO('SupplierMaster');
var StatusUpdate = function () {
    var self = this;
    self.parent = supplierMaster;
    self.name = self.parent.name + ".StatusUpdate";
    self.link = self.parent.statusUpdateTab;
    self.url = self.parent.statusUpdateUrl;
    self.scope = self.parent.scope.$('smstatusupdate');

    self.addButton = self.scope.$('button[ng-click="vm.clickAdd()"]');

    self.statusUpdateGrid = self.scope.$('tipgrid[gridcontainer="vm.smSupplierStatusGridContainer"]');

    self.saveButton = self.scope.$('button[ng-click="vm.saveSupplierStatus()"]');
};
module.exports = new StatusUpdate();
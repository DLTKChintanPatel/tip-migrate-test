//Status Update Tab of Supplier Master page
var supplierMaster = require('../SupplierMaster.js');
var StatusUpdate = function () {
    var self = this;
    self.name = "StatusUpdate";
    self.url = supplierMaster.statusUpdateUrl;
    self.scope = supplierMaster.scope.$('smstatusupdate');

    self.addButton = self.scope.$('button[ng-click="vm.clickAdd()"]');

    self.statusUpdateGrid = self.scope.$('tipgrid[gridcontainer="vm.smSupplierStatusGridContainer"]');

    self.saveButton = self.scope.$('button[ng-click="vm.saveSupplierStatus()"]');
};
module.exports = new StatusUpdate();
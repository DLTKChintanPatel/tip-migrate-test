//Associated Sub-Tiers Tab of Supplier Master page
var supplierMaster = require('../SupplierMaster.js');
var AssociatedSubtiers = function () {
    var self = this;
    self.name = "AssociatedSubtiers";
    self.url = supplierMaster.associatedSubtiersUrl;
    self.scope = supplierMaster.scope.$('smassociatedsubtiers');

    self.addButton = self.scope.$('button[ng-click="vm.clickAdd()"]');
    self.removeButton = self.scope.$('button[ng-click="vm.clickDelete(false)"]');

    self.associatedSubtiersGrid = self.scope.$('tipgrid[gridcontainer="vm.smAssociatedSubtiersGridContainer"]');

    self.saveButton = self.scope.$('button[ng-click="vm.clickSave()"]');
    self.cancelButton = self.scope.$('button[ng-click="vm.cancelSubtierClick()"]');
};
module.exports = new AssociatedSubtiers();
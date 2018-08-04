//Associated Sub-Tiers Tab of Supplier Master page
var supplierMaster = requirePO('SupplierMaster');
var AssociatedSubtiers = function () {
    var self = this;
    self.parent = supplierMaster;
    self.name = self.parent.name + ".AssociatedSubtiers";
    self.link = associatedSubtiersTab;
    self.url = self.parent.associatedSubtiersUrl;
    self.scope = self.parent.scope.$('smassociatedsubtiers');

    self.addButton = self.scope.$('button[ng-click="vm.clickAdd()"]');
    self.removeButton = self.scope.$('button[ng-click="vm.clickDelete(false)"]');

    self.associatedSubtiersGrid = self.scope.$('tipgrid[gridcontainer="vm.smAssociatedSubtiersGridContainer"]');

    self.saveButton = self.scope.$('button[ng-click="vm.clickSave()"]');
    self.cancelButton = self.scope.$('button[ng-click="vm.cancelSubtierClick()"]');
};
module.exports = new AssociatedSubtiers();
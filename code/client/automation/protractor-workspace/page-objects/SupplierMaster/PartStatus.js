//Part Status Tab of Supplier Master page
var supplierMaster = requirePO('SupplierMaster');
var PartStatus = function () {
    var self = this;
    self.parent = supplierMaster;
    self.name = self.parent.name + ".PartStatus";
    self.link = self.parent.partStatusTab;
    self.url = self.parent.partStatusUrl;
    self.scope = self.parent.scope.$('smpartstatus');

    self.addButton = self.scope.$('button[ng-click="vm.insertRow()"]');
    self.removeButton = self.scope.$('button[ng-click="vm.clickDelete()"]');
    self.cancelButton = self.scope.$('button[ng-click="vm.clickCancel()"]');
    self.massUpdateButton = self.scope.$('button[ng-click="vm.massUpdatePopup()"]');
    self.multipleSelectionCheckbox = self.scope.$('select#multipleSelection');

    self.partStatusGrid = self.scope.$('tipgrid[gridcontainer="vm.smPartStatusGridContainer"]');

    self.saveButton = self.scope.$('button[ng-click="vm.saveData()"]');
};
module.exports = new PartStatus();
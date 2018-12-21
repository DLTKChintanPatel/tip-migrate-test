//Associated Documents Tab of Supplier Master page
var supplierMaster = requirePO('SupplierMaster');
var AssociatedDocuments = function () {
    var self = this;
    self.parent = supplierMaster;
    self.name = self.parent.name + ".AssociatedDocuments";
    self.link = self.parent.associatedDocumentsTab;
    self.url = self.parent.associatedDocumentsUrl;
    self.scope = self.parent.scope.$('smassociateddocuments');

    self.addButton = self.scope.$('button[ng-click="vm.clickAdd()"]');
    self.removeButton = self.scope.$('button[ng-click="vm.clickDelete()"]');

    self.associatedDocumentsGrid = self.scope.$('tipgrid[gridcontainer="vm.smAssociatedDocumentsGridContainer"]');
};
module.exports = new AssociatedDocuments();
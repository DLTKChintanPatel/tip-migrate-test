//Associated Documents Tab of Supplier Master page
var supplierMaster = require('../SupplierMaster.js');
var AssociatedDocuments = function () {
    var self = this;
    self.name = "AssociatedDocuments";
    self.url = supplierMaster.associatedDocumentsUrl;
    self.scope = supplierMaster.scope.$('smassociateddocuments');

    self.addButton = self.scope.$('button[ng-click="vm.clickAdd()"]');
    self.removeButton = self.scope.$('button[ng-click="vm.clickDelete()"]');

    self.associatedDocumentsGrid = self.scope.$('tipgrid[gridcontainer="vm.smAssociatedDocumentsGridContainer"]');
};
module.exports = new AssociatedDocuments();
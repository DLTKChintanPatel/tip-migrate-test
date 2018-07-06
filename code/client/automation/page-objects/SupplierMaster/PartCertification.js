//Part Certification Tab of Supplier Master page
var supplierMaster = require('../SupplierMaster.js');
var PartCertification = function () {
    var self = this;
    self.name = "CommodityStatus";
    self.url = supplierMaster.partCertificationUrl;
    self.scope = supplierMaster.scope.$('smpartcertification');

    self.addButton = self.scope.$('button[ng-click="vm.insertRow()"]');
    self.removeButton = self.scope.$('button[ng-click="vm.clickDelete()"]');
    self.cancelButton = self.scope.$('button[ng-click="vm.clickCancel()"]');
    self.massUpdateButton = self.scope.$('button[ng-click="vm.massUpdatePopup()"]');
    self.multipleSelectionCheckbox = self.scope.$('select#multipleSelection');

    self.partCertificationGrid = self.scope.$('tipgrid[gridcontainer="vm.smPartCertificationGridContainer"]');

    self.commentsField = self.scope.$('textarea[ng-model="vm.commentText"]');
    self.attachmentbar = self.scope.$('attachmentbar');

    self.saveButton = self.scope.$('button[ng-click="vm.savePartCertification()"]');
};
module.exports = new PartCertification();
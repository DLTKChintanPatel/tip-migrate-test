//Commodity Status Tab of Supplier Master page
var supplierMaster = require('../SupplierMaster.js');
var CommodityStatus = function () {
    var self = this;
    self.name = "CommodityStatus";
    self.url = supplierMaster.commodityStatusUrl;
    self.scope = supplierMaster.scope.$('smcommodity');

    self.addButton = self.scope.$('button[ng-click="vm.clickAdd()"]');
    self.removeButton = self.scope.$('button[ng-click="vm.clickDelete()"]');
    self.cancelButton = self.scope.$('button[ng-click="vm.clickCancel()"]');

    self.commodityStatusGrid = self.scope.$('tipgrid[gridcontainer="vm.smCommodityGridContainer"]');

    self.saveButton = self.scope.$('button[ng-click="vm.processMassUpdate()"]');
};
module.exports = new CommodityStatus();
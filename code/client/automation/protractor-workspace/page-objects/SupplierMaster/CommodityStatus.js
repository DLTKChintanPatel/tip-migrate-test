//Commodity Status Tab of Supplier Master page
var supplierMaster = requirePO('SupplierMaster');
var CommodityStatus = function () {
    var self = this;
    self.parent = supplierMaster;
    self.name = self.parent.name + ".CommodityStatus";
    self.link = self.parent.commodityStatusTab;
    self.url = self.parent.commodityStatusUrl;
    self.scope = self.parent.scope.$('smcommodity');

    self.addButton = self.scope.$('button[ng-click="vm.clickAdd()"]');
    self.removeButton = self.scope.$('button[ng-click="vm.clickDelete()"]');
    self.cancelButton = self.scope.$('button[ng-click="vm.clickCancel()"]');

    self.commodityStatusGrid = self.scope.$('tipgrid[gridcontainer="vm.smCommodityGridContainer"]');

    self.saveButton = self.scope.$('button[ng-click="vm.processMassUpdate()"]');
};
module.exports = new CommodityStatus();
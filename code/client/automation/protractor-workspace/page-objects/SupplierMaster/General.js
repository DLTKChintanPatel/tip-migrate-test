//General Tab of Supplier Master page
'use strict';
var supplierMaster = requirePO('SupplierMaster');

var General = function () {
    var self = this;
    self.parent = supplierMaster;
    self.name = self.parent.name + ".General";
    self.link = self.parent.generalTab;
    self.url = self.parent.generalUrl;
    self.scope = self.parent.scope.$('smgeneral');

    //The following xpaths are necessary since the Supplier Master tabs seem to have numerous hidden elements with the same type and ID:
    self.div = '//div[not(contains(@class, "ng-hide"))]';
    self.style = '[@style="text-transform:uppercase"]';

    //General Tab
    self.supplierField = self.scope.element(by.xpath(self.div + '//input[@id="supplier"]' + self.style));
    self.parentSupplierIdField = self.scope.element(by.xpath(self.div + '//input[@id="parentSupplierId"]' + self.style));
    self.poYearToDateField = self.scope.element(by.xpath(self.div + '//input[@id="poYearToDate"]' + self.style));
    self.supplierNameField = self.scope.element(by.xpath(self.div + '//input[@id="supplierName"]' + self.style));
    self.subtierTypeDropdown = self.scope.element(by.xpath(self.div + '//select[@id="subtierType"]' + self.style));
    self.paymentYearToDateField = self.scope.element(by.xpath(self.div + '//input[@id="payementYearToDate"]' + self.style));
    self.srCategoryDropdown = self.scope.element(by.xpath(self.div + '//select[@id="srCategory"]' + self.style));
    self.appliesToFracasCheckbox = self.scope.element(by.xpath(self.div + '//input[@id="appliesToFracas"]' + self.style));
    self.previousYearPoTotalField = self.scope.element(by.xpath(self.div + '//input[@id="previousYearPOTotal"]' + self.style));
    self.supplierTypeDropdown = self.scope.element(by.xpath(self.div + '//select[@id="supplierType"]' + self.style));
    self.supplierLimitedCheckbox = self.scope.element(by.xpath(self.div + '//input[@id="supplierLimitedToToolManufacturing"]' + self.style));
    self.lastReceiptField = self.scope.element(by.xpath(self.div + '//input[@id="lastReceipt"]' + self.style));
    self.dateSupplierLastLoggedInField = self.scope.element(by.xpath(self.div + '//input[@id="dateLastLogin"]' + self.style));
    self.commentsField = self.scope.element(by.xpath(self.div + '//textarea[@id="comments"]' + self.style));

    self.saveButton = self.scope.$('button[ng-click="vm.saveData()"]');
    self.cancelButton = self.scope.$('button[ng-click="vm.cancelClick()"]');
};
module.exports = new General();
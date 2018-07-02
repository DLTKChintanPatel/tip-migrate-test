//Validation Tab of Supplier Category page
var supplierCategory = require('../SupplierCategory.js');
var Validation = function () {
    var self = this;
    self.name = "Validation";
    self.url = '';
    self.scope = supplierCategory.scope.$('div#validation');

    self.partNumberDropdown = self.scope.$('select[ng-model="vm.pnValidate"]');
    self.capabilityDropdown = self.scope.$('select[ng-model="vm.capabilityValidate"]');
    self.supplierTypeDropdown = self.scope.$('select[ng-model="vm.vendorTypeValidate"]');
    self.commodityCodeDropdown = self.scope.$('select[ng-model="vm.commodityValidate"]');

    self.partStatusEffectiveFromCheckbox = self.scope.$('input[ng-model="vm.partStatusEffectiveFrom"]');
    self.partStatusEffectiveToCheckbox = self.scope.$('input[ng-model="vm.partStatusEffectiveTo"]');

    self.previousTabLink = self.scope.$('a[onclick="openTab(event, \'blendedRating\')"]');
    self.nextTabLink = self.scope.$('a[onclick="openTab(event, \'reporting\')"]');
};
module.exports = new Validation();
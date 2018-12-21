//Validation Tab of Supplier Category page
var supplierCategory = requirePO('SupplierCategory');
var Validation = function () {
    var self = this;
    self.parent = supplierCategory;
    self.name = self.parent.name + ".Validation";
    self.link = self.parent.validationTab;
    self.scope = self.parent.scope.element(by.xpath('//div[contains(@id, "validation") and contains(@style, "display: block;")]'));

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
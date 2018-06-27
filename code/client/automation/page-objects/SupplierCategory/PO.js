//PO Tab of Supplier Category page
var supplierCategory = require('../SupplierCategory.js');
var PO = function () {
    var self = this;
    self.name = "PO";
    self.url = '';
    self.scope = supplierCategory.scope.$('div#po');

    //PO Tab
    self.allowableDaysEarlyField = self.scope.$('input[ng-model="vm.poEarlyShipDays"]');

    //TODO: Map rest of tab

};
module.exports = new PO();
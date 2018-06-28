//PO Tab of Supplier Category page
var supplierCategory = require('../SupplierCategory.js');
var PO = function () {
    var self = this;
    self.name = "PO";
    self.url = '';
    self.scope = supplierCategory.scope.$('div#po');

    //Scale Factor
    self.rateMethodDropdown = self.scope.$('select[ng-model="vm.poRateMethod"]');
    self.allowPurchaseTypeField = self.scope.$('input[ng-model="vm.poPurchaseTypes"]');

    //Date Type
    self.dateScheduledCheckbox = self.scope.$('input[ng-model="vm.usePoDateScheduled"]');
    self.dateOriginallyPromisedCheckbox = self.scope.$('input[ng-model="vm.usePoDatePromised"]');
    self.dateMrpNeededCheckbox = self.scope.$('input[ng-model="vm.usePoDateMRP"]');

    //Delivery Weighting
    self.piecesWeightField = self.scope.$('input[ng-model="vm.poDelivPieces"]');
    self.lotsWeightField = self.scope.$('input[ng-model="vm.poDelivLots"]');

    //PO with no Date
    self.ignoreBlankDatesRadio = self.scope.$('input[ng-model="vm.poNullDateOntime"][value="F"]');
    self.treatBlankDatesRadio = self.scope.$('input[ng-model="vm.poNullDateOntime"][value="T"]');

    //Delivery Window
    self.allowableDaysEarlyField = self.scope.$('input[ng-model="vm.poEarlyShipDays"]');
    self.allowableDaysLateField = self.scope.$('input[ng-model="vm.poLateShipDays"]');

    //Scale Factor
    self.scaleFactorGrid = self.scope.$('div#poDeliveryGridContainer');

    //TODO: Map rest of tab
    self.previousTabLink = self.scope.$('a[onclick="openTab(event, \'reporting\')"]');
    self.nextTabLink = self.scope.$('a[onclick="openTab(event, \'qualitative\')"]');
};
module.exports = new PO();
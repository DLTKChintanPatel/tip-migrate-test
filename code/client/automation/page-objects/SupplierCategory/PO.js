//PO Tab of Supplier Category page
var supplierCategory = requirePO('SupplierCategory');
var PO = function () {
    var self = this;
    self.parent = supplierCategory;
    self.name = self.parent.name + ".PO";
    self.link = self.parent.poTab;
    self.scope = self.parent.scope.element(by.xpath('//div[contains(@id, "po") and contains(@style, "display: block;")]'));

    //Scale Factor
    self.rateMethodDropdown = self.scope.$('select[ng-model="vm.poRateMethod"]');
    // self.rateMethodDropdown = {
    //     name: 'PO Rate Method Dropdown',
    //     elem: self.scope.$('select[ng-model="vm.poRateMethod"]'),
    //     db: 'SR_CATEGORY.PO_WINDOW_OR_SCALE'
    // };
    self.allowPurchaseTypeField = self.scope.$('input[ng-model="vm.poPurchaseTypes"]');

    //Date Type
    self.dateScheduledCheckbox = self.scope.$('input[ng-model="vm.usePoDateScheduled"]');
    self.datePromisedCheckbox = self.scope.$('input[ng-model="vm.usePoDatePromised"]');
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
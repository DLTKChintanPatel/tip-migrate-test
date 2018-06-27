//Receiving Tab of Supplier Category page
var supplierCategory = require('../SupplierCategory.js');
var Receiving = function () {
    var self = this;
    self.name = "Receiving";
    self.url = '';
    self.scope = supplierCategory.scope.$('div#receiving');

    //Scale Factor
    self.rateMethodDropDown = self.scope.$('select[ng-model="vm.winOrScaleDel"]');
        self.rateMethodOptions = self.rateMethodDropDown.$$('option');
    self.excludeReceiversField = self.scope.$('input[ng-model="vm.recPurchaseTypes"]');
    //Delivery Window
    self.allowableDaysEarlyField = self.scope.$('input[ng-model="vm.earlyShipDays"]');
    self.allowableDaysLateField = self.scope.$('input[ng-model="vm.lateShipDays"]');
    //Date Type
    self.dateScheduledCheckbox = self.scope.$('input[ng-change="vm.updateRecDate(\'dateScheduled\')"]');
    self.dateOriginallyPromisedCheckbox = self.scope.$('input[ng-change="vm.updateRecDate(\'datePromised\')"]');
    self.dateMrpNeededCheckbox = self.scope.$('input[ng-change="vm.updateRecDate(\'dateMRP\')"]');
    //Receivers with no Date
    self.ignoreBlankDatesRadio = self.scope.$('input[ng-model="vm.nullDateOntime"][value="F"]');
    self.treatBlankDatesRadio = self.scope.$('input[ng-model="vm.nullDateOntime"][value="T"]');
    //Quality Weighting
    self.qualityPiecesField = self.scope.$('input[ng-model="vm.riWeightPieces"]');
    self.qualityLotsField = self.scope.$('input[ng-model="vm.riWeightLots"]');
    //Delivery Weighting
    self.deliveryPiecesField = self.scope.$('input[ng-model="vm.riDelivPieces"]');
    self.deliveryLotsField = self.scope.$('input[ng-model="vm.riDelivLots"]');
    //Scale Factor div below is inside the tipgrid element; may have to refactor TipGrid.js......
    self.scaleFactorGrid = self.scope.$('div#recDeliveryGridContainer');

    self.changeRateMethod = function(rateMethod) {
        self.rateMethodDropDown.element(by.xpath('option[contains(text(),"' + rateMethod + '")]')).click();
    };
};
module.exports = new Receiving();
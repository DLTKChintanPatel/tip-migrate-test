var processMonthlyResults = require('../ProcessMonthlyResults.js');

var PODelivery = function () {
    var self = this;
    self.name = "PODelivery";
    self.url = processMonthlyResults.poDeliveryUrl;
    self.scope = processMonthlyResults.scope.$('podelivery');
    self.poDeliveriesGrid = self.scope.$('tipgrid[results="vm.domain.poDeliveriesData"]');
    self.daysEarlyLateGrid = self.scope.$('tipgrid[results="vm.domain.settings.srPoScales"]');

    //Main section
    self.allowableDaysEarlyField = self.scope.$('input[ng-model="vm.domain.settings.poEarlyShipDays"]');
    self.allowableDaysLateField = self.scope.$('input[ng-model="vm.domain.settings.poLateShipDays"]');
    self.purchasingActivityField = self.scope.$('input[ng-model="vm.domain.poDelivery.activeAbbr"]');
    //Delivery
    self.orderedPiecesField = self.scope.$('input[ng-model="vm.domain.poDelivery.deliveryPieces.qtyOrdered"]');
    self.onTimePiecesField = self.scope.$('input[ng-model="vm.domain.poDelivery.deliveryPieces.qtyOnTime"]');
    self.outstandingPiecesField = self.scope.$('input[ng-model="vm.domain.poDelivery.deliveryPieces.qtyOutstanding"]');
    self.earlyPiecesField = self.scope.$('input[ng-model="vm.domain.poDelivery.deliveryPieces.qtyEarly"]');
    self.latePiecesField = self.scope.$('input[ng-model="vm.domain.poDelivery.deliveryPieces.qtyLate"]');
    self.percentOnTimePiecesField = self.scope.$('input[ng-model="vm.domain.poDelivery.deliveryPieces.resultOnTime"]');
    self.percentOutstandingPiecesField = self.scope.$('input[ng-model="vm.domain.poDelivery.deliveryPieces.resultOutstanding"]');
    self.percentEarlyPiecesField = self.scope.$('input[ng-model="vm.domain.poDelivery.deliveryPieces.resultEarly"]');
    self.percentLatePiecesField = self.scope.$('input[ng-model="vm.domain.poDelivery.deliveryPieces.resultLate"]');
    self.poLineRatingField = self.scope.$('input[ng-model="vm.domain.poDelivery.result"]');
    //Date Type
    self.dateScheduledRadio = self.scope.$('input#usePoDateScheduled');
    self.datePromisedRadio = self.scope.$('input#usePoDatePromised');
    self.dateMrpNeededRadio = self.scope.$('input#usePoDateMRP');
    //Date Range
    self.dateRangeWindowRadio = self.scope.$('input[ng-checked="vm.domain.settings.poRateMethod != \'Scale\'"]');
    self.dateRangeScaleRadio =  self.scope.$('input[ng-checked="vm.domain.settings.poRateMethod == \'Scale\'"]');
};
module.exports = new PODelivery();
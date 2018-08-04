'use strict';
var processMonthlyResults = requirePO('ProcessMonthlyResults');

var ReceivingDelivery = function () {
    var self = this;
    self.parent = processMonthlyResults;
    self.name = self.parent.name + '.ReceivingDelivery';
    self.link = self.parent.receivingDeliveryTab;
    self.url = self.parent.receivingDeliveryUrl;
    self.scope = self.parent.scope.$('receivingdelivery');
    self.receivingDeliveryGrid = self.scope.$('tipgrid[results="vm.domain.receivingDeliveryGridData"]');
    self.scaleFactorGrid = self.scope.$('tipgrid[results="vm.domain.settings.srRiScales"]');

    //Main section
    self.allowableDaysEarlyField = self.scope.$('input[ng-model="vm.domain.settings.earlyShipDays"]');
    self.allowableDaysLateField = self.scope.$('input[ng-model="vm.domain.settings.lateShipDays"]');
    self.receivingActivityField = self.scope.$('input[ng-model="vm.domain.riDelivery.activeAbbr"]');
    //Delivery
    self.receivedPiecesField = self.scope.$('input[ng-model="vm.domain.riDelivery.deliveryPieces.qtyTotal"]');
    self.receivedLotsField = self.scope.$('input[ng-model="vm.domain.riDelivery.deliveryLots.qtyTotal"]');
    self.earlyPiecesField = self.scope.$('input[ng-model="vm.domain.riDelivery.deliveryPieces.qtyEarly"]');
    self.earlyLotsField = self.scope.$('input[ng-model="vm.domain.riDelivery.deliveryLots.qtyEarly"]');
    self.latePiecesField = self.scope.$('input[ng-model="vm.domain.riDelivery.deliveryPieces.qtyLate"]');
    self.lateLotsField = self.scope.$('input[ng-model="vm.domain.riDelivery.deliveryLots.qtyLate"]');
    self.percentOnTimePiecesField = self.scope.$('input[ng-model="vm.domain.riDelivery.deliveryPieces.resultOnTime"]');
    self.percentOnTimeLotsField = self.scope.$('input[ng-model="vm.domain.riDelivery.deliveryLots.resultOnTime"]');
    self.percentEarlyPiecesField = self.scope.$('input[ng-model="vm.domain.riDelivery.deliveryPieces.resultEarly"]');
    self.percentEarlyLotsField = self.scope.$('input[ng-model="vm.domain.riDelivery.deliveryLots.resultEarly"]');
    self.percentLatePiecesField = self.scope.$('input[ng-model="vm.domain.riDelivery.deliveryPieces.resultLate"]');
    self.percentLateLotsField = self.scope.$('input[ng-model="vm.domain.riDelivery.deliveryLots.resultLate"]');
    self.riDeliveryRatingField = self.scope.$('input[ng-model="vm.domain.riDelivery.result"]');
    //Date Type
    self.dateScheduledRadio = self.scope.$('input#useRecDateScheduled');
    self.datePromisedRadio = self.scope.$('input#useRecDatePromised');
    self.dateMrpNeededRadio = self.scope.$('input#useRecDateMRP');
    //Date Range
    self.dateRangeWindowRadio = self.scope.$('input[ng-checked="vm.domain.settings.winOrScaleDel != \'Scale\'"]');
    self.dateRangeScaleRadio =  self.scope.$('input[ng-checked="vm.domain.settings.winOrScaleDel == \'Scale\'"]');
};
module.exports = new ReceivingDelivery();
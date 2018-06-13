var processMonthlyResults = require('../ProcessMonthlyResults.js');

var ReceivingDelivery = function () {
    var self = this;
    self.name = 'ReceivingDelivery';
    self.url = processMonthlyResults.receivingDeliveryUrl;
    self.scope = processMonthlyResults.scope.$('receivingdelivery');
    //Main section
    self.allowableDaysEarlyField = self.scope.$('#allowableDaysEarly');
    self.allowableDaysLateField = self.scope.$('#allowableDaysLate');
    self.receivingActivityField = self.scope.$('#activityItem');
    //Delivery
    self.receivedPiecesField = self.scope.$('#receivePieces');
    self.receivedLotsField = self.scope.$('#receivedLots');
    self.earlyPiecesField = self.scope.$('#earlyPieces');
    self.earlyLotsField = self.scope.$('#earlyLots');
    self.latePiecesField = self.scope.$('#latePieces');
    self.lateLotsField = self.scope.$('#lateLots');
    self.percentOnTimePiecesField = self.scope.$('#onTimePieces');
    self.percentOnTimeLotsField = self.scope.$('#onTimeLots');
    self.percentEarlyPiecesField = self.scope.$('#percentEarlyPieces');
    self.percentEarlyLotsField = self.scope.$('#percentEarlyLots');
    self.percentLatePiecesField = self.scope.$('#percentLatePieces');
    self.percentLateLotsField = self.scope.$('#percentLateLots');
    self.riDeliveryRatingField = self.scope.$('#riDeliveryRating');
    //Date Type
    self.dateScheduledRadio = self.scope.$('input#useRecDateScheduled');
    self.datePromisedRadio = self.scope.$('input#useRecDatePromised');
    self.dateMrpNeededRadio = self.scope.$('input#useRecDateMRP');
    //Date Range
    self.dateRangeWindowRadio = self.scope.$('input[ng-checked="vm.domain.settings.winOrScaleDel != \'Scale\'"]');
    self.dateRangeScaleRadio =  self.scope.$('input[ng-checked="vm.domain.settings.winOrScaleDel == \'Scale\'"]');
};
module.exports = new ReceivingDelivery();
var processMonthlyResults = require('../ProcessMonthlyResults.js');

var ReceivingQuality = function () {
    var self = this;
    self.name = 'ReceivingQuality';
    self.url = processMonthlyResults.receivingQualityUrl;
    self.scope = processMonthlyResults.scope.$('receivingquality');

    self.receivingQualityGrid = self.scope.$('tipgrid[results="vm.domain.receivingQualityData"]');
    self.baseQualityRatingsCheckbox = self.scope.$('input#bqrDate');
    self.receivingActivityField = self.scope.$('input#activityItem');
    //Yes, there's a typo in the ID of the below field in the app
    self.acceptedPiecesField = self.scope.$('input#accetedPieces');
    self.acceptedLotsField = self.scope.$('input#acceptedLots');
    self.rejectedPiecesField = self.scope.$('input#rejectedPieces');
    self.rejectedLotsField = self.scope.$('input#rejectedLots');
    self.percentAcceptedPiecesField = self.scope.$('input#percentAcceptedPieces');
    self.percentAcceptedLotsField = self.scope.$('input#percentAcceptedLots');
    self.riQualityRatingField = self.scope.$('input#riQualityRating');
};
module.exports = new ReceivingQuality();
var processMonthlyResults = require('../ProcessMonthlyResults.js');

var Nonconformance = function () {
    var self = this;
    self.name = "Nonconformance";
    self.url = processMonthlyResults.nonconformanceUrl;
    self.scope = processMonthlyResults.scope.$('pmrnonconformance');
    self.nonconformanceGrid = self.scope.$('tipgrid[results="vm.domain.ncLineRecordsData"]');
    self.scaleFactorGrid = self.scope.$('tipgrid[results="vm.domain.settings.srNcScales"]');

    self.nonconformanceActivityField = self.scope.$('input[ng-model="vm.domain.ncRate.activeAbbr"]');
    //Nonconformance sub-section
    self.piecesRatedField = self.scope.$('input#piecesRated[ng-model="vm.domain.ncRate.ncPcsEval"]');
    self.lotsRatedField = self.scope.$('input[ng-model="vm.domain.ncRate.ncLotsEval"]');
    self.trueNcRatingField = self.scope.$('input[ng-model="vm.domain.ncRate.trueRating"]');
    self.finalNcRatingField = self.scope.$('input[ng-model="vm.domain.ncRate.finalRating"]');
    //Weight sub-section
    self.piecesField = self.scope.$('input[ng-model="vm.domain.settings.ncWeightPieces"]');
    self.lotsField = self.scope.$('input[ng-model="vm.domain.settings.ncWeightLots"]');
    self.useNcScaleFactorsCheckbox = self.scope.$('input[ng-checked="vm.domain.settings.useNcScales == \'T\'"]'); //#scaleFactors
};
module.exports = new Nonconformance();
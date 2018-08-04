var processMonthlyResults = requirePO('ProcessMonthlyResults');

var Nonconformance = function () {
    var self = this;
    self.parent = processMonthlyResults;
    self.name = self.parent.name + ".Nonconformance";
    self.link = self.parent.nonconformanceTab;
    self.url = self.parent.nonconformanceUrl;
    self.scope = self.parent.scope.$('pmrnonconformance');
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
var processMonthlyResults = requirePO('ProcessMonthlyResults');

var SixMonth = function () {
    var self = this;
    self.parent = processMonthlyResults;
    self.name = self.parent.name + ".SixMonth";
    self.link = self.parent.sixMonthTab;
    self.url = self.parent.sixMonthUrl;
    self.scope = self.parent.scope.$('sixmonth');

    //Blended Rating
        //RI Quality Rating row
        self.riQualityRatingResultField = self.scope.$('input[ng-model="vm.domain.month6Matrix.riQualityResult"]');
        self.riQualityRatingQualitySettingsField = self.scope.$('input[ng-model="vm.domain.month6Matrix.qRiQual"]');
        self.riQualityRatingQualityRatingField = self.scope.$('input[ng-model="vm.domain.month6Matrix.qRiQualRate"]');
        //These next two fields are always filled with "--":
        self.riQualityRatingDeliverySettingsField = self.scope.$('input#riqDelSetting');
        self.riQualityRatingDeliveryRatingField = self.scope.$('input#riqDelRating');
        self.riQualityRatingOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month6Matrix.rriQual"]');
        self.riQualityRatingOverallRatingField = self.scope.$('input[ng-model="vm.domain.month6Matrix.rriQualRate"]');

        //RI Delivery Rating row
        self.riDeliveryRatingResultField = self.scope.$('input[ng-model="vm.domain.month6Matrix.riDeliveryResult"]');
        //These next two fields are always filled with "--":
        self.riDeliveryRatingQualitySettingsField = self.scope.$('input#ridQualSetting');
        self.riDeliveryRatingQualityRatingField = self.scope.$('input#ridQualRating');
        self.riDeliveryRatingDeliverySettingsField = self.scope.$('input[ng-model="vm.domain.month6Matrix.receivingDeliveryWeight"]');
        self.riDeliveryRatingDeliveryRatingField = self.scope.$('input[ng-model="vm.domain.month6Matrix.receivingDeliveryRate"]');
        self.riDeliveryRatingOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month6Matrix.rriDel"]');
        self.riDeliveryRatingOverallRatingField = self.scope.$('input[ng-model="vm.domain.month6Matrix.rriDelRate"]');

        //PO Delivery row
        self.poDeliveryResultField = self.scope.$('input[ng-model="vm.domain.month6Matrix.poDeliveryResult"]');
        //These next two fields are always filled with "--":
        self.poDeliveryQualitySettingsField = self.scope.$('input#podQualSetting');
        self.poDeliveryQualityRatingField = self.scope.$('input#podQualRating');
        self.poDeliveryDeliverySettingsField = self.scope.$('input[ng-model="vm.domain.month6Matrix.poLineDeliveryWeight"]');
        self.poDeliveryDeliveryRatingField = self.scope.$('input[ng-model="vm.domain.month6Matrix.poLineDeliveryRate"]');
        self.poDeliveryOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month6Matrix.poLineDeliveryWeightOverall"]');
        self.poDeliveryOverallRatingField = self.scope.$('input[ng-model="vm.domain.month6Matrix.poLineDeliveryRateOverall"]');

        //Final NC Rating row
        self.finalNcRatingResultField = self.scope.$('input[ng-model="vm.domain.month6Matrix.ncResult"]');
        self.finalNcRatingQualitySettingsField = self.scope.$('input[ng-model="vm.domain.month6Matrix.finalNcRatingWeight"]');
        self.finalNcRatingQualityRatingField = self.scope.$('input[ng-model="vm.domain.month6Matrix.finalNcRate"]');
        //These next two fields are always filled with "--":
        self.finalNcRatingDeliverySettingsField = self.scope.$('input#fncDelSetting');
        self.finalNcRatingDeliveryRatingField = self.scope.$('input#fncDelRating');
        self.finalNcRatingOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month6Matrix.finalNcRatingWeightOverall"]');
        self.finalNcRatingOverallRatingField = self.scope.$('input[ng-model="vm.domain.month6Matrix.finalNcRatingRateOverall"]');

        //Final CA Rating row
        self.finalCaRatingResultField = self.scope.$('input[ng-model="vm.domain.month6Matrix.caResult"]');
        self.finalCaRatingQualitySettingsField = self.scope.$('input[ng-model="vm.domain.month6Matrix.qCa"]');
        self.finalCaRatingQualityRatingField = self.scope.$('input[ng-model="vm.domain.month6Matrix.qCaRate"]');
        //These next two fields are always filled with "--":
        self.finalCaRatingDeliverySettingsField = self.scope.$('input#fnaDelSetting');
        self.finalCaRatingDeliveryRatingField = self.scope.$('input#fnaDelRating');
        self.finalCaRatingOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month6Matrix.rca"]');
        self.finalCaRatingOverallRatingField = self.scope.$('input[ng-model="vm.domain.month6Matrix.rcaRate"]');

        //Qualitative Analysis Rating row
        self.qualitativeAnalysisRatingResultField = self.scope.$('input[ng-model="vm.domain.month6Matrix.qualitativeResult"]');
        self.qualitativeAnalysisRatingQualitySettingsField = self.scope.$('input[ng-model="vm.domain.month6Matrix.qualitativeAnalysisWeight"]');
        self.qualitativeAnalysisRatingQualityRatingField = self.scope.$('input[ng-model="vm.domain.month6Matrix.qualitativeAnalysisRate"]');
        //These next two fields are always filled with "--":
        self.qualitativeAnalysisRatingDeliverySettingsField = self.scope.$('input#qarDelSetting');
        self.qualitativeAnalysisRatingDeliveryRatingField = self.scope.$('input#qarDelRating');
        self.qualitativeAnalysisRatingOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month6Matrix.qualitativeAnalysisWeightOverall"]');
        self.qualitativeAnalysisRatingOverallRatingField = self.scope.$('input[ng-model="vm.domain.month6Matrix.qualitativeAnalysisRateOverall"]');
    
    self.qualitySixMonthField = self.scope.$('input[ng-model="vm.domain.month6Matrix.summary.qualitySummary"]');
    self.deliverySixMonthField = self.scope.$('input[ng-model="vm.domain.month6Matrix.summary.deliverySummary"]');
    self.overallSixMonthField = self.scope.$('input[ng-model="vm.domain.month6Matrix.summary.overallSummary"]');
};
module.exports = new SixMonth();
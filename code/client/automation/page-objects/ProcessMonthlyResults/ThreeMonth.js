var processMonthlyResults = requirePO('ProcessMonthlyResults');

var ThreeMonth = function () {
    var self = this;
    self.parent = processMonthlyResults;
    self.name = self.parent.name + ".ThreeMonth";
    self.link = self.parent.threeMonthTab;
    self.url = self.parent.threeMonthUrl;
    self.scope = self.parent.scope.$('threemonth');

    //Blended Rating
        //RI Quality Rating row
        self.riQualityRatingResultField = self.scope.$('input[ng-model="vm.domain.month3Matrix.riQualityResult"]');
        self.riQualityRatingQualitySettingsField = self.scope.$('input[ng-model="vm.domain.month3Matrix.qRiQual"]');
        self.riQualityRatingQualityRatingField = self.scope.$('input[ng-model="vm.domain.month3Matrix.qRiQualRate"]');
        //These next two fields are always filled with "--":
        self.riQualityRatingDeliverySettingsField = self.scope.$('input#riqDelSetting');
        self.riQualityRatingDeliveryRatingField = self.scope.$('input#riqDelRating');
        self.riQualityRatingOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month3Matrix.rriQual"]');
        self.riQualityRatingOverallRatingField = self.scope.$('input[ng-model="vm.domain.month3Matrix.rriQualRate"]');

        //RI Delivery Rating row
        self.riDeliveryRatingResultField = self.scope.$('input[ng-model="vm.domain.month3Matrix.riDeliveryResult"]');
        //These next two fields are always filled with "--":
        self.riDeliveryRatingQualitySettingsField = self.scope.$('input#ridQualSetting');
        self.riDeliveryRatingQualityRatingField = self.scope.$('input#ridQualRating');
        self.riDeliveryRatingDeliverySettingsField = self.scope.$('input[ng-model="vm.domain.month3Matrix.receivingDeliveryWeight"]');
        self.riDeliveryRatingDeliveryRatingField = self.scope.$('input[ng-model="vm.domain.month3Matrix.receivingDeliveryRate"]');
        self.riDeliveryRatingOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month3Matrix.rriDel"]');
        self.riDeliveryRatingOverallRatingField = self.scope.$('input[ng-model="vm.domain.month3Matrix.rriDelRate"]');

        //PO Delivery row
        self.poDeliveryResultField = self.scope.$('input[ng-model="vm.domain.month3Matrix.poDeliveryResult"]');
        //These next two fields are always filled with "--":
        self.poDeliveryQualitySettingsField = self.scope.$('input#podQualSetting');
        self.poDeliveryQualityRatingField = self.scope.$('input#podQualRating');
        self.poDeliveryDeliverySettingsField = self.scope.$('input[ng-model="vm.domain.month3Matrix.poLineDeliveryWeight"]');
        self.poDeliveryDeliveryRatingField = self.scope.$('input[ng-model="vm.domain.month3Matrix.poLineDeliveryRate"]');
        self.poDeliveryOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month3Matrix.poLineDeliveryWeightOverall"]');
        self.poDeliveryOverallRatingField = self.scope.$('input[ng-model="vm.domain.month3Matrix.poLineDeliveryRateOverall"]');

        //Final NC Rating row
        self.finalNcRatingResultField = self.scope.$('input[ng-model="vm.domain.month3Matrix.ncResult"]');
        self.finalNcRatingQualitySettingsField = self.scope.$('input[ng-model="vm.domain.month3Matrix.finalNcRatingWeight"]');
        self.finalNcRatingQualityRatingField = self.scope.$('input[ng-model="vm.domain.month3Matrix.finalNcRate"]');
        //These next two fields are always filled with "--":
        self.finalNcRatingDeliverySettingsField = self.scope.$('input#fncDelSetting');
        self.finalNcRatingDeliveryRatingField = self.scope.$('input#fncDelRating');
        self.finalNcRatingOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month3Matrix.finalNcRatingWeightOverall"]');
        self.finalNcRatingOverallRatingField = self.scope.$('input[ng-model="vm.domain.month3Matrix.finalNcRatingRateOverall"]');

        //Final CA Rating row
        self.finalCaRatingResultField = self.scope.$('input[ng-model="vm.domain.month3Matrix.caResult"]');
        self.finalCaRatingQualitySettingsField = self.scope.$('input[ng-model="vm.domain.month3Matrix.qCa"]');
        self.finalCaRatingQualityRatingField = self.scope.$('input[ng-model="vm.domain.month3Matrix.qCaRate"]');
        //These next two fields are always filled with "--":
        self.finalCaRatingDeliverySettingsField = self.scope.$('input#fnaDelSetting');
        self.finalCaRatingDeliveryRatingField = self.scope.$('input#fnaDelRating');
        self.finalCaRatingOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month3Matrix.rca"]');
        self.finalCaRatingOverallRatingField = self.scope.$('input[ng-model="vm.domain.month3Matrix.rcaRate"]');

        //Qualitative Analysis Rating row
        self.qualitativeAnalysisRatingResultField = self.scope.$('input[ng-model="vm.domain.month3Matrix.qualitativeResult"]');
        self.qualitativeAnalysisRatingQualitySettingsField = self.scope.$('input[ng-model="vm.domain.month3Matrix.qualitativeAnalysisWeight"]');
        self.qualitativeAnalysisRatingQualityRatingField = self.scope.$('input[ng-model="vm.domain.month3Matrix.qualitativeAnalysisRate"]');
        //These next two fields are always filled with "--":
        self.qualitativeAnalysisRatingDeliverySettingsField = self.scope.$('input#qarDelSetting');
        self.qualitativeAnalysisRatingDeliveryRatingField = self.scope.$('input#qarDelRating');
        self.qualitativeAnalysisRatingOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month3Matrix.qualitativeAnalysisWeightOverall"]');
        self.qualitativeAnalysisRatingOverallRatingField = self.scope.$('input[ng-model="vm.domain.month3Matrix.qualitativeAnalysisRateOverall"]');
    
    self.qualityThreeMonthField = self.scope.$('input[ng-model="vm.domain.month3Matrix.summary.qualitySummary"]');
    self.deliveryThreeMonthField = self.scope.$('input[ng-model="vm.domain.month3Matrix.summary.deliverySummary"]');
    self.overallThreeMonthField = self.scope.$('input[ng-model="vm.domain.month3Matrix.summary.overallSummary"]');
};
module.exports = new ThreeMonth();
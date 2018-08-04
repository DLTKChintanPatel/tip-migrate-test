var processMonthlyResults = requirePO('ProcessMonthlyResults');

var TwelveMonth = function () {
    var self = this;
    self.parent = processMonthlyResults;
    self.name = self.parent.name + ".TwelveMonth";
    self.link = self.parent.twelveMonthTab;
    self.url = self.parent.twelveMonthUrl;
    self.scope = self.parent.scope.$('twelvemonth');

    //Blended Rating
        //RI Quality Rating row
        self.riQualityRatingResultField = self.scope.$('input[ng-model="vm.domain.month12Matrix.riQualityResult"]');
        self.riQualityRatingQualitySettingsField = self.scope.$('input[ng-model="vm.domain.month12Matrix.qRiQual"]');
        self.riQualityRatingQualityRatingField = self.scope.$('input[ng-model="vm.domain.month12Matrix.qRiQualRate"]');
        //These next two fields are always filled with "--":
        self.riQualityRatingDeliverySettingsField = self.scope.$('input#riqDelSetting');
        self.riQualityRatingDeliveryRatingField = self.scope.$('input#riqDelRating');
        self.riQualityRatingOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month12Matrix.rriQual"]');
        self.riQualityRatingOverallRatingField = self.scope.$('input[ng-model="vm.domain.month12Matrix.rriQualRate"]');

        //RI Delivery Rating row
        self.riDeliveryRatingResultField = self.scope.$('input[ng-model="vm.domain.month12Matrix.riDeliveryResult"]');
        //These next two fields are always filled with "--":
        self.riDeliveryRatingQualitySettingsField = self.scope.$('input#ridQualSetting');
        self.riDeliveryRatingQualityRatingField = self.scope.$('input#ridQualRating');
        self.riDeliveryRatingDeliverySettingsField = self.scope.$('input[ng-model="vm.domain.month12Matrix.receivingDeliveryWeight"]');
        self.riDeliveryRatingDeliveryRatingField = self.scope.$('input[ng-model="vm.domain.month12Matrix.receivingDeliveryRate"]');
        self.riDeliveryRatingOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month12Matrix.rriDel"]');
        self.riDeliveryRatingOverallRatingField = self.scope.$('input[ng-model="vm.domain.month12Matrix.rriDelRate"]');

        //PO Delivery row
        self.poDeliveryResultField = self.scope.$('input[ng-model="vm.domain.month12Matrix.poDeliveryResult"]');
        //These next two fields are always filled with "--":
        self.poDeliveryQualitySettingsField = self.scope.$('input#podQualSetting');
        self.poDeliveryQualityRatingField = self.scope.$('input#podQualRating');
        self.poDeliveryDeliverySettingsField = self.scope.$('input[ng-model="vm.domain.month12Matrix.poLineDeliveryWeight"]');
        self.poDeliveryDeliveryRatingField = self.scope.$('input[ng-model="vm.domain.month12Matrix.poLineDeliveryRate"]');
        self.poDeliveryOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month12Matrix.poLineDeliveryWeightOverall"]');
        self.poDeliveryOverallRatingField = self.scope.$('input[ng-model="vm.domain.month12Matrix.poLineDeliveryRateOverall"]');

        //Final NC Rating row
        self.finalNcRatingResultField = self.scope.$('input[ng-model="vm.domain.month12Matrix.ncResult"]');
        self.finalNcRatingQualitySettingsField = self.scope.$('input[ng-model="vm.domain.month12Matrix.finalNcRatingWeight"]');
        self.finalNcRatingQualityRatingField = self.scope.$('input[ng-model="vm.domain.month12Matrix.finalNcRate"]');
        //These next two fields are always filled with "--":
        self.finalNcRatingDeliverySettingsField = self.scope.$('input#fncDelSetting');
        self.finalNcRatingDeliveryRatingField = self.scope.$('input#fncDelRating');
        self.finalNcRatingOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month12Matrix.finalNcRatingWeightOverall"]');
        self.finalNcRatingOverallRatingField = self.scope.$('input[ng-model="vm.domain.month12Matrix.finalNcRatingRateOverall"]');

        //Final CA Rating row
        self.finalCaRatingResultField = self.scope.$('input[ng-model="vm.domain.month12Matrix.caResult"]');
        self.finalCaRatingQualitySettingsField = self.scope.$('input[ng-model="vm.domain.month12Matrix.qCa"]');
        self.finalCaRatingQualityRatingField = self.scope.$('input[ng-model="vm.domain.month12Matrix.qCaRate"]');
        //These next two fields are always filled with "--":
        self.finalCaRatingDeliverySettingsField = self.scope.$('input#fnaDelSetting');
        self.finalCaRatingDeliveryRatingField = self.scope.$('input#fnaDelRating');
        self.finalCaRatingOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month12Matrix.rca"]');
        self.finalCaRatingOverallRatingField = self.scope.$('input[ng-model="vm.domain.month12Matrix.rcaRate"]');

        //Qualitative Analysis Rating row
        self.qualitativeAnalysisRatingResultField = self.scope.$('input[ng-model="vm.domain.month12Matrix.qualitativeResult"]');
        self.qualitativeAnalysisRatingQualitySettingsField = self.scope.$('input[ng-model="vm.domain.month12Matrix.qualitativeAnalysisWeight"]');
        self.qualitativeAnalysisRatingQualityRatingField = self.scope.$('input[ng-model="vm.domain.month12Matrix.qualitativeAnalysisRate"]');
        //These next two fields are always filled with "--":
        self.qualitativeAnalysisRatingDeliverySettingsField = self.scope.$('input#qarDelSetting');
        self.qualitativeAnalysisRatingDeliveryRatingField = self.scope.$('input#qarDelRating');
        self.qualitativeAnalysisRatingOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month12Matrix.qualitativeAnalysisWeightOverall"]');
        self.qualitativeAnalysisRatingOverallRatingField = self.scope.$('input[ng-model="vm.domain.month12Matrix.qualitativeAnalysisRateOverall"]');
    
    self.qualityTwelveMonthField = self.scope.$('input[ng-model="vm.domain.month12Matrix.summary.qualitySummary"]');
    self.deliveryTwelveMonthField = self.scope.$('input[ng-model="vm.domain.month12Matrix.summary.deliverySummary"]');
    self.overallTwelveMonthField = self.scope.$('input[ng-model="vm.domain.month12Matrix.summary.overallSummary"]');
};
module.exports = new TwelveMonth();
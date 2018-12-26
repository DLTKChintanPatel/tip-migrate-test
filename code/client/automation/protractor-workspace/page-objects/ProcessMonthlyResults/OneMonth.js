var processMonthlyResults = requirePO('ProcessMonthlyResults');

var OneMonth = function () {
    var self = this;
    self.parent = processMonthlyResults;
    self.name = self.parent.name + ".OneMonth";
    self.link = self.parent.oneMonthTab;
    self.url = self.parent.oneMonthUrl;
    self.scope = self.parent.scope.$('onemonth');

    //Blended Rating
        //RI Quality Rating row
        self.riQualityRatingResultField = self.scope.$('input[ng-model="vm.domain.month1Matrix.riQualityResult"]');
        self.riQualityRatingQualitySettingsField = self.scope.$('input[ng-model="vm.domain.month1Matrix.qRiQual"]');
        self.riQualityRatingQualityRatingField = self.scope.$('input[ng-model="vm.domain.month1Matrix.qRiQualRate"]');
        //These next two fields are always filled with "--":
        self.riQualityRatingDeliverySettingsField = self.scope.$('input#riqDelSetting');
        self.riQualityRatingDeliveryRatingField = self.scope.$('input#riqDelRating');
        self.riQualityRatingOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month1Matrix.rriQual"]');
        self.riQualityRatingOverallRatingField = self.scope.$('input[ng-model="vm.domain.month1Matrix.rriQualRate"]');

        //RI Delivery Rating row
        self.riDeliveryRatingResultField = self.scope.$('input[ng-model="vm.domain.month1Matrix.riDeliveryResult"]');
        //These next two fields are always filled with "--":
        self.riDeliveryRatingQualitySettingsField = self.scope.$('input#ridQualSetting');
        self.riDeliveryRatingQualityRatingField = self.scope.$('input#ridQualRating');
        self.riDeliveryRatingDeliverySettingsField = self.scope.$('input[ng-model="vm.domain.month1Matrix.receivingDeliveryWeight"]');
        self.riDeliveryRatingDeliveryRatingField = self.scope.$('input[ng-model="vm.domain.month1Matrix.receivingDeliveryRate"]');
        self.riDeliveryRatingOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month1Matrix.rriDel"]');
        self.riDeliveryRatingOverallRatingField = self.scope.$('input[ng-model="vm.domain.month1Matrix.rriDelRate"]');

        //PO Delivery row
        self.poDeliveryResultField = self.scope.$('input[ng-model="vm.domain.month1Matrix.poDeliveryResult"]');
        //These next two fields are always filled with "--":
        self.poDeliveryQualitySettingsField = self.scope.$('input#podQualSetting');
        self.poDeliveryQualityRatingField = self.scope.$('input#podQualRating');
        self.poDeliveryDeliverySettingsField = self.scope.$('input[ng-model="vm.domain.month1Matrix.poLineDeliveryWeight"]');
        self.poDeliveryDeliveryRatingField = self.scope.$('input[ng-model="vm.domain.month1Matrix.poLineDeliveryRate"]');
        self.poDeliveryOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month1Matrix.poLineDeliveryWeightOverall"]');
        self.poDeliveryOverallRatingField = self.scope.$('input[ng-model="vm.domain.month1Matrix.poLineDeliveryRateOverall"]');

        //Final NC Rating row
        self.finalNcRatingResultField = self.scope.$('input[ng-model="vm.domain.month1Matrix.ncResult"]');
        self.finalNcRatingQualitySettingsField = self.scope.$('input[ng-model="vm.domain.month1Matrix.finalNcRatingWeight"]');
        self.finalNcRatingQualityRatingField = self.scope.$('input[ng-model="vm.domain.month1Matrix.finalNcRate"]');
        //These next two fields are always filled with "--":
        self.finalNcRatingDeliverySettingsField = self.scope.$('input#fncDelSetting');
        self.finalNcRatingDeliveryRatingField = self.scope.$('input#fncDelRating');
        self.finalNcRatingOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month1Matrix.finalNcRatingWeightOverall"]');
        self.finalNcRatingOverallRatingField = self.scope.$('input[ng-model="vm.domain.month1Matrix.finalNcRatingRateOverall"]');

        //Final CA Rating row
        self.finalCaRatingResultField = self.scope.$('input[ng-model="vm.domain.month1Matrix.caResult"]');
        self.finalCaRatingQualitySettingsField = self.scope.$('input[ng-model="vm.domain.month1Matrix.qCa"]');
        self.finalCaRatingQualityRatingField = self.scope.$('input[ng-model="vm.domain.month1Matrix.qCaRate"]');
        //These next two fields are always filled with "--":
        self.finalCaRatingDeliverySettingsField = self.scope.$('input#fnaDelSetting');
        self.finalCaRatingDeliveryRatingField = self.scope.$('input#fnaDelRating');
        self.finalCaRatingOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month1Matrix.rca"]');
        self.finalCaRatingOverallRatingField = self.scope.$('input[ng-model="vm.domain.month1Matrix.rcaRate"]');

        //Qualitative Analysis Rating row
        self.qualitativeAnalysisRatingResultField = self.scope.$('input[ng-model="vm.domain.month1Matrix.qualitativeResult"]');
        self.qualitativeAnalysisRatingQualitySettingsField = self.scope.$('input[ng-model="vm.domain.month1Matrix.qualitativeAnalysisWeight"]');
        self.qualitativeAnalysisRatingQualityRatingField = self.scope.$('input[ng-model="vm.domain.month1Matrix.qualitativeAnalysisRate"]');
        //These next two fields are always filled with "--":
        self.qualitativeAnalysisRatingDeliverySettingsField = self.scope.$('input#qarDelSetting');
        self.qualitativeAnalysisRatingDeliveryRatingField = self.scope.$('input#qarDelRating');
        self.qualitativeAnalysisRatingOverallSettingsField = self.scope.$('input[ng-model="vm.domain.month1Matrix.qualitativeAnalysisWeightOverall"]');
        self.qualitativeAnalysisRatingOverallRatingField = self.scope.$('input[ng-model="vm.domain.month1Matrix.qualitativeAnalysisRateOverall"]');

    self.qualityOneMonthField = self.scope.$('input[ng-model="vm.domain.month1Matrix.summary.qualitySummary"]');
    self.deliveryOneMonthField = self.scope.$('input[ng-model="vm.domain.month1Matrix.summary.deliverySummary"]');
    self.overallOneMonthField = self.scope.$('input[ng-model="vm.domain.month1Matrix.summary.overallSummary"]');

    //Current Monthly Activity
    self.purchasingActivityField = self.scope.$('input[ng-model="vm.domain.poDelivery.activeAbbr"]');
    self.receivingActivityField = self.scope.$('input[ng-model="vm.domain.riDelivery.activeAbbr"]');
    self.nonconformanceActivityField = self.scope.$('input[ng-model="vm.domain.ncRate.activeAbbr"]');

};
module.exports = new OneMonth();
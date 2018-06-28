//Blended Rating Tab of Supplier Category page
var supplierCategory = require('../SupplierCategory.js');
var BlendedRating = function () {
    var self = this;
    self.name = "BlendedRating";
    self.url = '';
    self.scope = supplierCategory.scope.$('div#blendedRating');

    //Delivery Settings
    self.deliveryReceivingWeightField = self.scope.$('input[ng-model="vm.receivingDeliveryWeight"]');
    self.deliveryPoLineWeightField = self.scope.$('input[ng-model="vm.poLineDeliveryWeight"]');
    self.deliveryTotalWeightField = self.scope.$('input[ng-model="vm.deliveryTotal"]');
    
    //Quality Settings
    self.qualityQualitativeWeightField = self.scope.$('input[ng-model="vm.qualitativeAnalysisWeight"]');
    self.qualityRiQualityRatingWeightField = self.scope.$('input[ng-model="vm.qriQual"]');
    self.qualityFinalNcRatingWeightField = self.scope.$('input[ng-model="vm.finalNcRatingWeight"]');
    self.qualityFinalCaRatingWeightField = self.scope.$('input[ng-model="vm.qca"]');
    self.qualityDpmoRatingWeightField = self.scope.$('input[ng-model="vm.dpmoWeight"]');
    self.qualityTotalWeightField = self.scope.$('input[ng-model="vm.qualityTotal"]');

    //Overall Settings
    self.overallReceivingWeightField = self.scope.$('input[ng-model="vm.rriDel"]');
    self.overallPoLineWeightField = self.scope.$('input[ng-model="vm.poLineDeliveryWeightOverall"]');
    self.overallQualitativeWeightField = self.scope.$('input[ng-model="vm.qualitativeAnalysisWeightOverall"]');
    self.overallRiQualityRatingWeightField = self.scope.$('input[ng-model="vm.rriQual"]');
    self.overallFinalNcRatingWeightField = self.scope.$('input[ng-model="vm.finalNcRatingWeightOverall"]');
    self.overallFinalCaRatingWeightField = self.scope.$('input[ng-model="vm.rca"]');
    self.overallDpmoRatingWeightField = self.scope.$('input[ng-model="vm.dpmoWeightOverall"]');
    self.overallTotalWeightField = self.scope.$('input[ng-model="vm.overallTotal"]');

    self.previousTabLink = self.scope.$('a[onclick="openTab(event, \'nonconformance\')"]');
    self.nextTabLink = self.scope.$('a[onclick="openTab(event, \'validation\')"]');
};
module.exports = new BlendedRating();
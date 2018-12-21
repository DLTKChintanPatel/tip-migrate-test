//Blended Rating Tab of Supplier Category page
var supplierCategory = requirePO('SupplierCategory');
var BlendedRating = function () {
    var self = this;
    self.parent = supplierCategory;
    self.name = self.parent.name + ".BlendedRating";
    self.link = self.parent.blendedRatingTab;
    self.scope = self.parent.scope.element(by.xpath('//div[contains(@id, "blendedRating") and contains(@style, "display: block;")]'));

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

    self.invalidDeliveryTotalMessage = 'Blending Rating Delivery settings total should be 100';
    self.invalidQualityTotalMessage = 'Blending Rating Quality settings total should be 100';
    self.invalidOverallTotalMessage = 'Blending Rating Overall settings total to 100';

    self.sumSection = function (section) {
        var deliveryFieldsToSum = ['deliveryReceivingWeightField', 'deliveryPoLineWeightField'];
        var qualityFieldsToSum = ['qualityQualitativeWeightField', 'qualityRiQualityRatingWeightField', 'qualityFinalNcRatingWeightField', 'qualityFinalCaRatingWeightField', 'qualityDpmoRatingWeightField'];
        var overallFieldsToSum = ['overallReceivingWeightField', 'overallPoLineWeightField', 'overallQualitativeWeightField', 'overallRiQualityRatingWeightField', 'overallFinalNcRatingWeightField', 'overallFinalCaRatingWeightField', 'overallDpmoRatingWeightField'];

        var tabStr = 'self.'
        var continueAdding = true;
        var sectionSum = 0;
        var sectionStr = section + 'FieldsToSum';
        var fieldsToSum = eval(sectionStr);

        function addFields(fieldsToSum, index) {
            fieldsToSum = fieldsToSum;
            index = (index + 1) || 0;
            return new Promise(function (resolve) {
                var fieldStr = tabStr + fieldsToSum[index];
                var elem = eval(fieldStr);
                elem.getAttribute('value').then(function (value) {
                    sectionSum += parseInt(value);
                    if (index == (fieldsToSum.length - 1)) {
                        continueAdding = false;
                    }
                }).then(function () {
                    resolve(continueAdding);
                });
            }).then(function (continueAdding) {
                return continueAdding ?
                    addFields(fieldsToSum, index) :
                    sectionSum;
            });
        }

        return addFields(fieldsToSum);
    };
};
module.exports = new BlendedRating();

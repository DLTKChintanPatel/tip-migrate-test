//Nonconformance Tab of Supplier Category page
var supplierCategory = require('../SupplierCategory.js');
var Nonconformance = function () {
    var self = this;
    self.name = "Nonconformance";
    self.url = '';
    self.scope = supplierCategory.scope.$('div#nonconformance');

    //Disposition Scale Factors
    self.useNcDispositionScaleFactorsCheckbox = self.scope.$('input[ng-model="vm.useNcScales"]');
    self.ncScaleGrid = self.scope.$('div#ncScaleGridContainer');

    //Nonconformance Weight
    self.piecesWeightField = self.scope.$('input[ng-model="vm.ncWeightPieces"]');
    self.lotsWeightField = self.scope.$('input[ng-model="vm.ncWeightLots"]');

    self.previousTabLink = self.scope.$('a[onclick="openTab(event, \'receiving\')"]');
    self.nextTabLink = self.scope.$('a[onclick="openTab(event, \'blendedRating\')"]');

    self.invalidWeightTotalMessage = 'NonConformance weights total should be 100';

    self.sumWeights = function () {
        var fieldsToSum = ['piecesWeightField', 'lotsWeightField'];

        var tabStr = 'self.'
        var continueAdding = true;
        var sectionSum = 0;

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
module.exports = new Nonconformance();
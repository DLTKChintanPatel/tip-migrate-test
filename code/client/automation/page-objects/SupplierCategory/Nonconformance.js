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
};
module.exports = new Nonconformance();
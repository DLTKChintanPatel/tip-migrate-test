//Qualitative Tab of Supplier Category page
var supplierCategory = require('../SupplierCategory.js');
var Qualitative = function () {
    var self = this;
    self.name = "Qualitative";
    self.url = '';
    self.scope = supplierCategory.scope.$('div#qualitative');

    //Qualitative Analysis Setup
    self.qualitativeGrid = self.scope.$('div#qicWeightsGridContainer');
    self.qualitativeTotalField = self.scope.$('input[ng-model="vm.qiTotal"]');
    
    self.previousTabLink = self.scope.$('a[onclick="openTab(event, \'po\')"]');
    self.nextTabLink = self.scope.$('a[onclick="openTab(event, \'comments\')"]');
};
module.exports = new Qualitative();
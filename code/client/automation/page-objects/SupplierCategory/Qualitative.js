//Qualitative Tab of Supplier Category page
var supplierCategory = requirePO('SupplierCategory');
var Qualitative = function () {
    var self = this;
    self.parent = supplierCategory;
    self.name = self.parent.name + ".Qualitative";
    self.link = self.parent.qualitativeTab;
    self.scope = self.parent.scope.element(by.xpath('//div[contains(@id, "qualitative") and contains(@style, "display: block;")]'));

    //Qualitative Analysis Setup
    self.qualitativeGrid = self.scope.$('div#qicWeightsGridContainer');
    self.qualitativeTotalField = self.scope.$('input[ng-model="vm.qiTotal"]');
    
    self.previousTabLink = self.scope.$('a[onclick="openTab(event, \'po\')"]');
    self.nextTabLink = self.scope.$('a[onclick="openTab(event, \'comments\')"]');
};
module.exports = new Qualitative();
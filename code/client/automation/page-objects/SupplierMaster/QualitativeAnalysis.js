//Qualitative Analysis Tab of Supplier Master page
var supplierMaster = requirePO('SupplierMaster');
var QualitativeAnalysis = function () {
    var self = this;
    self.parent = supplierMaster;
    self.name = self.parent.name + ".QualitativeAnalysis";
    self.link = self.parent.qualitativeAnalysisTab;
    self.url = self.parent.qualitativeAnalysisUrl;
    self.scope = self.parent.scope.$('smqualitativeanalysis');

    self.qualitativeAnalysisGrid = self.scope.$('tipgrid[gridcontainer="vm.smQAContainer"]');

    self.saveButton = self.scope.$('button[ng-click="vm.saveData()"]');
};
module.exports = new QualitativeAnalysis();
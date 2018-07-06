//Qualitative Analysis Tab of Supplier Master page
var supplierMaster = require('../SupplierMaster.js');
var QualitativeAnalysis = function () {
    var self = this;
    self.name = "QualitativeAnalysis";
    self.url = supplierMaster.qualitativeAnalysisUrl;
    self.scope = supplierMaster.scope.$('div#SMQAParentId');

    self.qualitativeAnalysisGrid = self.scope.$('tipgrid[gridcontainer="vm.smQAContainer"]');

    self.saveButton = self.scope.$('button[ng-click="vm.saveData()"]');
};
module.exports = new QualitativeAnalysis();
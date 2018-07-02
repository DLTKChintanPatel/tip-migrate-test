var SupplierMaster = function () {
    var self = this;
    self.name = 'SupplierMaster';
    self.url = browser.params.baseUrl + browser.params.appUrl + 'suppliermaster/supplierquery';
    self.title = browser.params.appTitle;
    self.scope = $('suppliermaster.ng-scope');

    //Navigation
    self.queryTab = self.scope.$('li#supplierquery');
    self.generalTab = self.scope.$('li#supplierGeneral');
    self.addressTab = self.scope.$('li#supplierAddress');
    self.ratingHistoryTab = self.scope.$('li#supplierHistory');
    self.surveyResultsTab = self.scope.$('li#supplierSurvey');
    self.qualitativeAnalysisTab = self.scope.$('li#qualitativeAnalysis');
    self.supplierRecoveryTab = self.scope.$('li#supplierRecovery');
    self.processCapabilityTab = self.scope.$('li#supplierProcess');
    self.currentRatingTab = self.scope.$('li#supplierCurrentRating');
    self.statusUpdateTab = self.scope.$('li#supplierStatusUpdate');
    self.reportSetupTab = self.scope.$('li#supplierReportSetup');
    self.partStatusTab = self.scope.$('li#supplierPartStatus');
    self.commodityStatusTab = self.scope.$('li#supplierCommodity');
    self.partCertificationTab = self.scope.$('li#supplierPartCertification');
    self.associatedDocumentsTab = self.scope.$('li#supplierDocuments');
    self.associatedSubtiersTab = self.scope.$('li#supplierSubtiers');

    //Common elements across some or all tabs
    self.plusButton = self.scope.$('button[ng-click="vm.clickAdd()"]');
    self.newButton = self.scope.$('button[ng-click="vm.clearFields()"]');
    self.saveButton = self.scope.$('button[ng-click="vm.saveData()"]');
    self.cancelButton = self.scope.$('button[ng-click="vm.cancelClick()"]');

    //Rating History Tab
    //Survey Results Tab
    //Qualitative Analysis Tab
    //Supplier Recovery Tab
    //Process Capability Tab
    //Current Rating Tab
    //Status Update Tab
    //Report Setup Tab
    //Part Status Tab
    //Commodity Status Tab
    //Part Certification Tab
    //Associated Documents Tab
    //Associated Sub-tiers Tab


    self.goTo = function() {
        browser.get(self.url);
    };

    self.select = function(element) {
        browser.wait(eval(element).click(), 5000);
    };
};
module.exports = new SupplierMaster();
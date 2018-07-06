var SupplierMaster = function () {
    var self = this;
    self.name = 'SupplierMaster';
    self.url = browser.params.baseUrl + browser.params.appUrl + 'suppliermaster/supplierquery';
    self.title = browser.params.appTitle;
    self.scope = $('suppliermaster.ng-scope');

    //Navigation
    self.queryTab = self.scope.$('li#supplierquery');
    self.queryUrl = self.url + 'supplierquery';
    self.generalTab = self.scope.$('li#supplierGeneral');
    self.generalUrl = self.url + 'smgeneral';
    self.addressTab = self.scope.$('li#supplierAddress');
    self.addressUrl = self.url + 'smaddress';
    self.ratingHistoryTab = self.scope.$('li#supplierHistory');
    self.ratingHistoryUrl = self.url + 'smratinghistory';
    self.surveyResultsTab = self.scope.$('li#supplierSurvey');
    self.surveyResultsUrl = self.url + 'smsurveyresults';
    self.qualitativeAnalysisTab = self.scope.$('li#qualitativeAnalysis');
    self.qualitativeAnalysisUrl = self.url + 'smqualitativeanalysis';
    self.supplierRecoveryTab = self.scope.$('li#supplierRecovery');
    self.supplierRecoveryUrl = self.url + 'smsupplierrecovery';
    self.processCapabilityTab = self.scope.$('li#supplierProcess');
    self.processCapabilityUrl = self.url + 'smprocesscapability';
    self.currentRatingTab = self.scope.$('li#supplierCurrentRating');
    self.currentRatingUrl = self.url + 'smcurrentrating';
    self.statusUpdateTab = self.scope.$('li#supplierStatusUpdate');
    self.statusUpdateUrl = self.url + 'smstatusupdate';
    self.reportSetupTab = self.scope.$('li#supplierReportSetup');
    self.reportSetupUrl = self.url + 'smreportsetup';
    self.partStatusTab = self.scope.$('li#supplierPartStatus');
    self.partStatusUrl = self.url + 'smpartstatus';
    self.commodityStatusTab = self.scope.$('li#supplierCommodity');
    self.commodityStatusUrl = self.url + 'smcommodity';
    self.partCertificationTab = self.scope.$('li#supplierPartCertification');
    self.partCertificationUrl = self.url + 'smpartcertification';
    self.associatedDocumentsTab = self.scope.$('li#supplierDocuments');
    self.associatedDocumentsUrl = self.url + 'smassociateddocuments';
    self.associatedSubtiersTab = self.scope.$('li#supplierSubtiers');
    self.associatedSubtiersUrl = self.url + 'smassociatedsubtiers';

    //Common elements across some or all tabs
    self.plusButton = self.scope.$('button[ng-click="vm.clickAdd()"]');
    self.newButton = self.scope.$('button[ng-click="vm.clearFields()"]');
    self.saveButton = self.scope.$('button[ng-click="vm.saveData()"]');
    self.cancelButton = self.scope.$('button[ng-click="vm.cancelClick()"]');


    self.goTo = function() {
        browser.get(self.url);
    };

    self.select = function(element) {
        browser.wait(eval(element).click(), 5000);
    };
};
module.exports = new SupplierMaster();
'use strict';
var supplierManagement = requirePO('MegaMenu/Modals/SupplierManagement');

var SupplierMaster = function () {
    var self = this;
    self.name = 'SupplierMaster';
    self.parent = supplierManagement;
    self.link = self.parent.supplierMasterLink;
    self.url = browser.params.baseUrl + browser.params.appUrl + 'suppliermaster/';
    self.title = browser.params.appTitle;
    self.scope = $('div#pageContent').$('suppliermaster');

    //Navigation
    self.queryTab = self.scope.$('a[ui-sref="app.suppliermaster.supplierquery"]');
    self.queryUrl = self.url + 'supplierquery';
    self.generalTab = self.scope.$('a[ui-sref="app.suppliermaster.smgeneral"]');
    self.generalUrl = self.url + 'smgeneral';
    self.addressTab = self.scope.$('a[ui-sref="app.suppliermaster.smaddress"]');
    self.addressUrl = self.url + 'smaddress';
    self.ratingHistoryTab = self.scope.$('a[ui-sref="app.suppliermaster.smratinghistory"]');
    self.ratingHistoryUrl = self.url + 'smratinghistory';
    self.surveyResultsTab = self.scope.$('a[ui-sref="app.suppliermaster.smsurveyresults"]');
    self.surveyResultsUrl = self.url + 'smsurveyresults';
    self.qualitativeAnalysisTab = self.scope.$('a[ui-sref="app.suppliermaster.smqualitativeanalysis"]');
    self.qualitativeAnalysisUrl = self.url + 'smqualitativeanalysis';
    self.supplierRecoveryTab = self.scope.$('a[ui-sref="app.suppliermaster.smsupplierrecovery"]');
    self.supplierRecoveryUrl = self.url + 'smsupplierrecovery';
    self.processCapabilityTab = self.scope.$('a[ui-sref="app.suppliermaster.smprocesscapability"]');
    self.processCapabilityUrl = self.url + 'smprocesscapability';
    self.currentRatingTab = self.scope.$('a[ui-sref="app.suppliermaster.smcurrentrating"]');
    self.currentRatingUrl = self.url + 'smcurrentrating';
    self.statusUpdateTab = self.scope.$('a[ui-sref="app.suppliermaster.smstatusupdate"]');
    self.statusUpdateUrl = self.url + 'smstatusupdate';
    self.reportSetupTab = self.scope.$('a[ui-sref="app.suppliermaster.smreportsetup"]');
    self.reportSetupUrl = self.url + 'smreportsetup';
    self.partStatusTab = self.scope.$('a[ui-sref="app.suppliermaster.smpartstatus"]');
    self.partStatusUrl = self.url + 'smpartstatus';
    self.commodityStatusTab = self.scope.$('a[ui-sref="app.suppliermaster.smcommodity"]');
    self.commodityStatusUrl = self.url + 'smcommodity';
    self.partCertificationTab = self.scope.$('a[ui-sref="app.suppliermaster.smpartcertification"]');
    self.partCertificationUrl = self.url + 'smpartcertification';
    self.associatedDocumentsTab = self.scope.$('a[ui-sref="app.suppliermaster.smassociateddocuments"]');
    self.associatedDocumentsUrl = self.url + 'smassociateddocuments';
    self.associatedSubtiersTab = self.scope.$('a[ui-sref="app.suppliermaster.smassociatedsubtiers"]');
    self.associatedSubtiersUrl = self.url + 'smassociatedsubtiers';

    //Common elements across some or all tabs
    self.plusButton = self.scope.$('button[ng-click="vm.clickAdd()"]');
    self.newButton = self.scope.$('button[ng-click="vm.clearFields()"]');
    self.saveButton = self.scope.$('button[ng-click="vm.saveData()"]');
    self.cancelButton = self.scope.$('button[ng-click="vm.cancelClick()"]');

    self.select = function(element) {
        browser.wait(eval(element).click(), 5000);
    };
};
module.exports = new SupplierMaster();
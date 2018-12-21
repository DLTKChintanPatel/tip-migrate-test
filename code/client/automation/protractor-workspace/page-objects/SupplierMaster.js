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

    //Header
    //Unfortunately for both of the labels below, those elements do not have any unique or identifying attributes, so I am forced to use more exact paths.
    self.currentSupplierLabel = self.scope.$('div.page-title').element(by.xpath('//label[contains(text(), "Supplier:")]//following-sibling::span[1]'));
    self.currentSiteCodeLabel = self.scope.element(by.xpath('//div[@class="page-title"]//div[contains(string(), "Site Code:")]//span'));
    // NOTE: Do not use below method; this essentially grabs the whole page:
    // self.currentSiteCodeLabel = self.scope.$('div.page-title').element(by.xpath('//div[contains(string(), "Site Code:")]'));
    self.firstSupplierButton = self.scope.$('button[ng-click="vm.moveToFirstSupplier()"]');
    self.previousSupplierButton = self.scope.$('button[ng-click="vm.moveToPrevSupplier()"]');
    self.nextSupplierButton = self.scope.$('button[ng-click="vm.moveToNextSupplier()"]');
    self.lastSupplierButton = self.scope.$('button[ng-click="vm.moveToLastSupplier()"]');
    self.toggleSupplierDetailButton = self.scope.$('a.open-detail');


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

    self.validateCurrentSupplier = function({supplierId, siteCode, supplierName}) {
        return self.currentSupplierLabel.getText().then(function(text) {
            if(supplierId) {
                since('Supplier ID \'' + supplierId + '\' not found in current supplier label: ' + text).expect(text.includes(supplierId)).toBe(true);
                since('Supplier ID \'#{expected}\' was not the first ' + supplierId.length + ' characters of the current supplier label: #{actual}').expect(text.slice(0,supplierId.length)).toBe(supplierId);
            }
            if(supplierName) {
                since('Supplier Name \'' + supplierName + '\' not found in current supplier label: ' + text).expect(text.includes(supplierName)).toBe(true);
                since('Supplier Name \'#{expected}\' was not the last ' + supplierName.length + ' characters of the current supplier label: #{actual}').expect(text.slice(-supplierName.length)).toBe(supplierName);
            }
            if(siteCode) {
                since('Expected current Site Code to be "#{expected}" but it is "#{actual}"').expect(self.currentSiteCodeLabel.getText()).toBe(siteCode);
            }
        });
    }
};
module.exports = new SupplierMaster();
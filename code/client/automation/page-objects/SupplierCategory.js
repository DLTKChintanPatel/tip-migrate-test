'use strict';
var supplierManagement = requirePO('MegaMenu/Modals/SupplierManagement');

var SupplierCategory = function () {
    var self = this;
    self.name = "SupplierCategory";
    self.parent = supplierManagement;
    self.link = self.parent.supplierCategoryLink;
    self.url = browser.params.baseUrl + browser.params.appUrl + 'suppliercategory';
    self.title = browser.params.appTitle;
    self.scope = $('suppliercategory');
    // self.scope = $('div#supplierCategory');

    //Navigation
    self.detailsButton = self.scope.$('a.open-detail');
    self.generalTab = self.scope.$('a#genTab');
    self.correctiveActionTab = self.scope.$('a#caTab');
    self.receivingTab = self.scope.$('a#recTab');
    self.nonconformanceTab = self.scope.$('a#ncTab');
    self.blendedRatingTab = self.scope.$('li[onclick="openTab(event, \'blendedRating\')"]');
    // self.blendedRatingTab = self.scope.$('li#blendedRatingTab');
    // self.blendedRatingTab = self.scope.$('a#blendTab');
    self.validationTab = self.scope.$('a#valTab');
    self.reportingTab = self.scope.$('a#rptTab');
    self.poTab = self.scope.$('a#pordTab');
    self.qualitativeTab = self.scope.$('a#qualTab');
    self.commentsTab = self.scope.$('a#comTab');
    self.historyTab = self.scope.$('a#histTab');
    self.listTab = self.scope.$('li[ng-click="vm.openListTab($event)"]');
    // self.listTab = self.scope.$('li#listTab');
    // self.listTab = self.scope.$('a#lstTab');

    //Unsaved Changes Modal
    self.unsavedChangesModal = $('div#SrCatUpdateWarningMess');
    self.unsavedChangesBody = self.unsavedChangesModal.$('div.modal-body');
    self.unsavedChangesModalYesButton = self.unsavedChangesModal.$('button[ng-click="vm.validateAndSaveSrCategory(event)"]');
    self.unsavedChangesModalNoButton = self.unsavedChangesModal.$('button[ng-click="vm.donotUpdateSrCat(event)"]');
    //Note: The value actually in the warning modal body has tons of white space on both ends; to verify it's correct,
    // grab the value, use a .then() and compare using .trim():
    self.unsavedChangesWarningMessage = 'Supplier category is modified. Do you want to save?';
};
module.exports = new SupplierCategory();
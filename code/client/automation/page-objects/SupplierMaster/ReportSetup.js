//Report Setup Tab of Supplier Master page
var supplierMaster = require('../SupplierMaster.js');
var ReportSetup = function () {
    var self = this;
    self.name = "ReportSetup";
    self.url = supplierMaster.reportSetupUrl;
    self.scope = supplierMaster.scope.$('smreportsetup');

    self.firstNameField = self.scope.$('input#vqualFirst');
    self.lastNameField = self.scope.$('input#vqualLast');
    self.emailField = self.scope.$('input#vqualEmail');
    self.deliveryPerformanceField = self.scope.$('input#dlvrPrfmTrgt');
    self.qualityPerformanceField = self.scope.$('input#qltyPrfmTrgt');
    self.distributionGroupField = self.scope.$('input#letterGroup');
    self.emailLoginIdField = self.scope.$('input#ratingAlertUser');
    self.sendRatingAlertField = self.scope.$('input#alertRatingPercnt');

    self.overwriteDefaultRatingAlertCheckbox = self.scope.$('input#useAlertRating');
    self.notificationRatingDropdown = self.scope.$('select#alertUseRate');
    

    self.saveButton = self.scope.$('button[ng-click="vm.saveData()"]');
    //The ng-hide attribute is the ONLY identifying piece of information for the cancel button on this page (other than its innertext)
    self.cancelButton = self.scope.$('button[ng-hide="vm.setReportViewOnly"]');
};
module.exports = new ReportSetup();
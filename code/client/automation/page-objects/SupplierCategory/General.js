//General Tab of Supplier Category page
var supplierCategory = require('../SupplierCategory.js');
var General = function () {
    var self = this;
    self.name = "General";
    self.url = '';
    self.scope = supplierCategory.scope.$('div#general');

    //Scale Factor
    self.srCategoryField = self.scope.$('input[ng-model="vm.srCategory"]'); //id=generalSrCategory
    self.descriptionField = self.scope.$('textarea[ng-model="vm.ta.srCategoryDescription"]');
    self.monthsDropdown = self.scope.$('select[ng-model="vm.calcActiveOrCal"]');
    self.dormantAfterField = self.scope.$('input[ng-model="vm.dormantInactiveMonths"]');

    //Revision
    self.versionNumberField = self.scope.$('input[ng-model="vm.srCategoryRevision"]');
    self.revisionByField = self.scope.$('input[ng-model="vm.srCategoryRevisionBy"]');
    self.dateRevisedField = self.scope.$('input[ng-model="vm.srCategoryDateRevised"]');
    self.primaryInternalContact = self.scope.$('input[ng-model="vm.defaultInternalContact1"]');
    self.secondaryInternalContact = self.scope.$('input[ng-model="vm.defaultInternalContact2"]')

    //Bid Calculator
    self.certificationValueFromDropdown = self.scope.$('select[ng-model="vm.srCertFromSmPn"]');

    //Credit Certification
    self.dollarAmountField = self.scope.$('input[ng-model="vm.certCreditAmount"]');
    self.percentageAmountFIeld = self.scope.$('input[ng-model="vm.certCreditPercnt"]');

    //Use Rating Of
    self.ratingOfDropdown = self.scope.$('select[ng-model="vm.bidcalcUseRate"]');
};
module.exports = new General();
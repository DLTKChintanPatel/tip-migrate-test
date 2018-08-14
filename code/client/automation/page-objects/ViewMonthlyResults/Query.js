'use strict';
var viewmonthlyresults = requirePO('ViewMonthlyResults');
var Query = function() {
    var self = this;
    self.parent = viewmonthlyresults;
    self.name = self.parent.name + '.Query';
    self.url = self.parent.queryUrl;
    self.scope = $('vmrquerybuild');
    self.link = self.parent.queryTab;

    //Navigation Buttons
    self.clearButton = self.scope.$('button[ng-click="vm.clearFields()"]');
    self.okButton = self.scope.$('button[ng-click="vm.getQueryData()"]');
    //Clicking the OK button takes you to the Supplier List tab with any matching results

    //Query Fields
    self.supplierIdField = self.scope.$('input#supplierSearch');
    self.supplierNameField = self.scope.$('input#supplierNameSearch');
    self.supplierTypeField = self.scope.$('input#supplierType');
    self.srCategoryField = self.scope.$('input#srCatagory');
    self.cityField = self.scope.$('input#city');
    self.stateField = self.scope.$('input#state');
    self.printGroupField = self.scope.$('input#printGroup');
    self.rateMonthField = self.scope.$('input#ratingMonth');
    self.rateYearField = self.scope.$('input#ratingYear');
    self.riActivityDropdown = self.scope.$('select#riActivity');
    self.parentSupplierIdField = self.scope.$('input#partentSupplierid');
    self.surveyApprovalClassField = self.scope.$('input#surveyApprovalClass');

    //Order By Radio Buttons
    self.bySupplierRadio = self.scope.$('input#bySupplier');
    self.bySupplierNameRadio = self.scope.$('input#bySupplierName');
}
module.exports = new Query();
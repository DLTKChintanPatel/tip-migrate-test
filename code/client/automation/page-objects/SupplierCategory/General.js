//General Tab of Supplier Category page
var supplierCategory = requirePO('SupplierCategory');
var General = function () {
    var self = this;
    self.parent = supplierCategory;
    self.name = self.parent.name + ".General";
    self.link = self.parent.generalTab;
    self.scope = self.parent.scope.element(by.xpath('//div[contains(@id, "general") and contains(@style, "display: block;")]'));


    //Scale Factor
    self.srCategoryField = self.scope.$('input[ng-model="vm.srCategory"]'); //id=generalSrCategory
    self.descriptionField = self.scope.$('textarea[ng-model="vm.ta.srCategoryDescription"]');
    self.expandDescriptionIcon = self.scope.$('label[ng-click="vm.openZoomMemoForm(vm.descElement)"]');
        self.descriptionModal = self.scope.$('tipzoommemoform');
        self.expandedDescriptionField = self.descriptionModal.$('textarea#tadesc');
        self.descriptionModalOkButton = self.descriptionModal.$('button[data-dismiss="modal"]');
    self.monthsDropdown = self.scope.$('select[ng-model="vm.calcActiveOrCal"]');
    self.dormantAfterField = self.scope.$('input[ng-model="vm.dormantInactiveMonths"]');

    //Revision
    self.versionNumberField = self.scope.$('input[ng-model="vm.srCategoryRevision"]');
    self.revisionByField = self.scope.$('input[ng-model="vm.srCategoryRevisionBy"]');
    self.revisionBySearchIcon = self.scope.$('span[ng-click="vm.viewInfoDrilldown(vm.srCategoryRevisionBy, vm.vari[0].REVISION_BY, vm.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO)"]');
    self.dateRevisedField = self.scope.$('input[ng-model="vm.srCategoryDateRevised"]');
    self.primaryInternalContactField = self.scope.$('input[ng-model="vm.defaultInternalContact1"]');
    self.primaryInternalContactSearchIcon = self.scope.$('input[ng-click="vm.viewInfoDrilldown(vm.defaultInternalContact1, vm.vari[0].INTERNAL_CONTACT, vm.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO)"]');
    self.secondaryInternalContactField = self.scope.$('input[ng-model="vm.defaultInternalContact2"]');
    self.secondaryInternalContactSearchIcon = self.scope.$('input[ng-click="vm.viewInfoDrilldown(vm.defaultInternalContact2, vm.vari[0].INTERNAL_CONTACT, vm.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO)"]');


    //Bid Calculator
    self.certificationValueFromDropdown = self.scope.$('select[ng-model="vm.srCertFromSmPn"]');

    //Credit Certification
    self.dollarAmountField = self.scope.$('input[ng-model="vm.certCreditAmount"]');
    self.percentageAmountFIeld = self.scope.$('input[ng-model="vm.certCreditPercnt"]');

    //Use Rating Of
    self.ratingOfDropdown = self.scope.$('select[ng-model="vm.bidcalcUseRate"]');

    self.nextTabLink = self.scope.$('a[onclick="openTab(event, \'correctiveAction\')"]');
};
module.exports = new General();
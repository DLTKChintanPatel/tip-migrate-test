//Address Tab of Supplier Master page
var supplierMaster = requirePO('SupplierMaster');
var Address = function () {
    var self = this;
    self.parent = supplierMaster;
    self.name = self.parent.name + ".Address";
    self.link = self.parent.addressTab;
    self.url = self.parent.addressUrl;
    self.scope = self.parent.scope.$('smaddress');

    //Address Tab
    self.siteCodeField = self.scope.$('input#siteCode');
    self.hostSiteIdField = self.scope.$('input#hostSiteId');
    self.address1Field = self.scope.$('input#add1');
    self.address2Field = self.scope.$('input#add2');
    self.address3Field = self.scope.$('input#add3');
    self.address4Field = self.scope.$('input#add4');
    self.address5Field = self.scope.$('input#add5');
    self.address6Field = self.scope.$('input#add6');
    self.websiteAddressField = self.scope.$('input#www');
    self.useForReportsCheckbox = self.scope.$('input#useForReports');
    self.primaryInternalContactField = self.scope.$('input#internalContact');
    self.phoneNumberField = self.scope.$('input#phone');
    self.faxNumberField = self.scope.$('input#fax');
    self.purchasingContactField = self.scope.$('input#contact1');
    self.purchasingContactPhoneField = self.scope.$('input#contact1Phone');
    self.purchasingContactEmailField = self.scope.$('input#contact1Email');
    self.qualityContactField = self.scope.$('input#qualityContact');
    self.qualityContactPhoneField = self.scope.$('input#contact2Phone');
    self.qualityContactEmailField = self.scope.$('input#contact2Email');
    self.secondaryInternalContactField = self.scope.$('input#internalContact2');
    self.ldDoDaacField = self.scope.$('input#entidLdDoDaac');
    self.unDunsField = self.scope.$('input#entidUnDuns');
    self.dCageCodeField = self.scope.$('input#entidDCageCode');
    self.cityField = self.scope.$('input#city');
    self.stateField = self.scope.$('input#state');
    self.countyField = self.scope.$('input#county');
    self.postalCodeField = self.scope.$('input#zip');
    self.provinceField = self.scope.$('input#province');
};
module.exports = new Address();
//Address Tab of Supplier Master page
var supplierMaster = requirePO('SupplierMaster');
var Address = function () {
    var self = this;
    self.parent = supplierMaster;
    self.name = self.parent.name + ".Address";
    self.link = self.parent.addressTab;
    self.url = self.parent.addressUrl;
    self.scope = self.parent.scope.$('smaddress');

    //The following xpaths are necessary since the Supplier Master tabs seem to have numerous hidden elements with the same type and ID:
    self.div = '//div[not(contains(@class, "ng-hide"))]';
    self.style = '[@style="text-transform:uppercase"]';

    //Address Tab
    self.siteCodeField = self.scope.element(by.xpath(self.div + '//input[@id="siteCode" and not(@style="text-transform:uppercase")]'));
    self.hostSiteIdField = self.scope.element(by.xpath(self.div + '//input[@id="hostSiteId"]' + self.style));
    self.address1Field = self.scope.element(by.xpath(self.div + '//input[@id="add1"]' + self.style));
    self.address2Field = self.scope.element(by.xpath(self.div + '//input[@id="add2"]' + self.style));
    self.address3Field = self.scope.element(by.xpath(self.div + '//input[@id="add3"]' + self.style));
    self.address4Field = self.scope.element(by.xpath(self.div + '//input[@id="add4"]' + self.style));
    self.address5Field = self.scope.element(by.xpath(self.div + '//input[@id="add5"]' + self.style));
    self.address6Field = self.scope.element(by.xpath(self.div + '//input[@id="add6"]' + self.style));
    self.websiteAddressField = self.scope.element(by.xpath(self.div + '//input[@id="www"]' + self.style));
    self.useForReportsCheckbox = self.scope.element(by.xpath(self.div + '//input[@id="useForReports"]' + self.style));
    self.primaryInternalContactField = self.scope.element(by.xpath(self.div + '//input[@id="internalContact"]' + self.style));
    self.phoneNumberField = self.scope.element(by.xpath(self.div + '//input[@id="phone"]' + self.style));
    self.faxNumberField = self.scope.element(by.xpath(self.div + '//input[@id="fax"]' + self.style));
    self.purchasingContactField = self.scope.element(by.xpath(self.div + '//input[@id="contact1"]' + self.style));
    self.purchasingContactPhoneField = self.scope.element(by.xpath(self.div + '//input[@id="contact1Phone"]' + self.style));
    self.purchasingContactEmailField = self.scope.element(by.xpath(self.div + '//input[@id="contact1Email"]' + self.style));
    self.qualityContactField = self.scope.element(by.xpath(self.div + '//input[@id="qualityContact"]' + self.style));
    self.qualityContactPhoneField = self.scope.element(by.xpath(self.div + '//input[@id="contact2Phone"]' + self.style));
    self.qualityContactEmailField = self.scope.element(by.xpath(self.div + '//input[@id="contact2Email"]' + self.style));
    self.secondaryInternalContactField = self.scope.element(by.xpath(self.div + '//input[@id="internalContact2"]' + self.style));
    self.ldDoDaacField = self.scope.element(by.xpath(self.div + '//input[@id="entidLdDoDaac"]' + self.style));
    self.unDunsField = self.scope.element(by.xpath(self.div + '//input[@id="entidUnDuns"]' + self.style));
    self.dCageCodeField = self.scope.element(by.xpath(self.div + '//input[@id="entidDCageCode"]' + self.style));
    self.cityField = self.scope.element(by.xpath(self.div + '//input[@id="city"]' + self.style));
    self.stateField = self.scope.element(by.xpath(self.div + '//input[@id="state"]' + self.style));
    self.countyField = self.scope.element(by.xpath(self.div + '//input[@id="county"]' + self.style));
    self.postalCodeField = self.scope.element(by.xpath(self.div + '//input[@id="zip"]' + self.style));
    self.provinceField = self.scope.element(by.xpath(self.div + '//input[@id="province"]' + self.style));
};
module.exports = new Address();
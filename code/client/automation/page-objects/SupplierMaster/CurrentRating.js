//Current Rating Tab of Supplier Master page
var supplierMaster = requirePO('SupplierMaster');
var CurrentRating = function () {
    var self = this;
    self.parent = supplierMaster;
    self.name = self.parent.name + ".CurrentRating";
    self.link = self.parent.currentRatingTab;
    self.url = self.parent.currentRatingUrl;
    self.scope = self.parent.scope.$('smcurrentrating');

    self.div = '//div[not(contains(@class, "ng-hide"))]';
    self.style = '[@style="text-transform:uppercase"]';
    //Rating Last Calculated
    self.businessUnitField = self.scope.element(by.xpath(self.div + '//input[@id="businessUnit"]' + self.style));
    self.riActivityField = self.scope.element(by.xpath(self.div + '//input[@id="riActivity"]' + self.style));
    self.monthField = self.scope.element(by.xpath(self.div + '//input[@id="ratingMonth"]' + self.style));
    self.yearField = self.scope.element(by.xpath(self.div + '//input[@id="ratingYear"]' + self.style));
    self.poActivityField = self.scope.element(by.xpath(self.div + '//input[@id="poActivity"]' + self.style));
    self.ncActivityField = self.scope.element(by.xpath(self.div + '//input[@id="ncActivity"]' + self.style));

    //Blended Rating
    self.overallOneMonthField = self.scope.element(by.xpath(self.div + '//input[@id="overall1Month"]' + self.style));
    self.deliveryOneMonthField = self.scope.element(by.xpath(self.div + '//input[@id="delivery1Month"]' + self.style));
    self.qualityOneMonthField = self.scope.element(by.xpath(self.div + '//input[@id="quality1Month"]' + self.style));

    self.overallThreeMonthField = self.scope.element(by.xpath(self.div + '//input[@id="overall3Month"]' + self.style));
    self.deliveryThreeMonthField = self.scope.element(by.xpath(self.div + '//input[@id="delivery3Month"]' + self.style));
    self.qualityThreeMonthField = self.scope.element(by.xpath(self.div + '//input[@id="quality3Month"]' + self.style));

    self.overallSixMonthField = self.scope.element(by.xpath(self.div + '//input[@id="overall6Month"]' + self.style));
    self.deliverySixMonthField = self.scope.element(by.xpath(self.div + '//input[@id="delivery6Month"]' + self.style));
    self.qualitySixMonthField = self.scope.element(by.xpath(self.div + '//input[@id="quality6Month"]' + self.style));

    self.overallTwelveMonthField = self.scope.element(by.xpath(self.div + '//input[@id="overall12Month"]' + self.style));
    self.deliveryTwelveMonthField = self.scope.element(by.xpath(self.div + '//input[@id="delivery12Month"]' + self.style));
    self.qualityTwelveMonthField = self.scope.element(by.xpath(self.div + '//input[@id="quality12Month"]' + self.style));
};
module.exports = new CurrentRating();
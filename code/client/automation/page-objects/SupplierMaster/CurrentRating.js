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
    // self.businessUnitField = self.scope.$('input#businessUnit');
    self.riActivityField = self.scope.element(by.xpath(self.div + '//input[@id="riActivity"]' + self.style));
    // self.riActivityField = self.scope.$('input#riActivity');
    self.monthField = self.scope.element(by.xpath(self.div + '//input[@id="ratingMonth"]' + self.style));
    // self.monthField = self.scope.$('input#ratingMonth');
    self.yearField = self.scope.element(by.xpath(self.div + '//input[@id="ratingYear"]' + self.style));
    // self.yearField = self.scope.$('input#ratingYear');
    self.poActivityField = self.scope.element(by.xpath(self.div + '//input[@id="poActivity"]' + self.style));
    // self.poActivityField = self.scope.$('input#poActivity');
    self.ncActivityField = self.scope.element(by.xpath(self.div + '//input[@id="ncActivity"]' + self.style));
    // self.ncActivityField = self.scope.$('input#ncActivity');

    //Blended Rating
    self.overallOneMonthField = self.scope.element(by.xpath(self.div + '//input[@id="overall1Month"]' + self.style));
    // self.overallOneMonthField = self.scope.$('input#overall1Month');
    self.deliveryOneMonthField = self.scope.element(by.xpath(self.div + '//input[@id="delivery1Month"]' + self.style));
    // self.deliveryOneMonthField = self.scope.$('input#delivery1Month');
    self.qualityOneMonthField = self.scope.element(by.xpath(self.div + '//input[@id="quality1Month"]' + self.style));
    // self.qualityOneMonthField = self.scope.$('input#quality1Month');

    self.overallThreeMonthField = self.scope.element(by.xpath(self.div + '//input[@id="overall3Month"]' + self.style));
    // self.overallThreeMonthField = self.scope.$('input#overall3Month');
    self.deliveryThreeMonthField = self.scope.element(by.xpath(self.div + '//input[@id="delivery3Month"]' + self.style));
    // self.deliveryThreeMonthField = self.scope.$('input#delivery3Month');
    self.qualityThreeMonthField = self.scope.element(by.xpath(self.div + '//input[@id="quality3Month"]' + self.style));
    // self.qualityThreeMonthField = self.scope.$('input#quality3Month');

    self.overallSixMonthField = self.scope.element(by.xpath(self.div + '//input[@id="overall6Month"]' + self.style));
    // self.overallSixMonthField = self.scope.$('input#overall6Month');
    self.deliverySixMonthField = self.scope.element(by.xpath(self.div + '//input[@id="delivery6Month"]' + self.style));
    // self.deliverySixMonthField = self.scope.$('input#delivery6Month');
    self.qualitySixMonthField = self.scope.element(by.xpath(self.div + '//input[@id="quality6Month"]' + self.style));
    // self.qualitySixMonthField = self.scope.$('input#quality6Month');

    self.overallTwelveMonthField = self.scope.element(by.xpath(self.div + '//input[@id="overall12Month"]' + self.style));
    // self.overallTwelveMonthField = self.scope.$('input#overall12Month');
    self.deliveryTwelveMonthField = self.scope.element(by.xpath(self.div + '//input[@id="delivery12Month"]' + self.style));
    // self.deliveryTwelveMonthField = self.scope.$('input#delivery12Month');
    self.qualityTwelveMonthField = self.scope.element(by.xpath(self.div + '//input[@id="quality12Month"]' + self.style));
    // self.qualityTwelveMonthField = self.scope.$('input#quality12Month');
};
module.exports = new CurrentRating();
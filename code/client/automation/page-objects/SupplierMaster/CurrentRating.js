//Current Rating Tab of Supplier Master page
var supplierMaster = require('../SupplierMaster.js');
var CurrentRating = function () {
    var self = this;
    self.name = "CurrentRating";
    self.url = supplierMaster.currentRatingUrl;
    self.scope = supplierMaster.scope.$('smcurrentrating');

    //Rating Last Calculated
    self.businessUnitField = self.scope.$('input#businessUnit');
    self.riActivityField = self.scope.$('input#riActivity');
    self.monthField = self.scope.$('input#ratingMonth');
    self.yearField = self.scope.$('input#ratingYear');
    self.poActivityField = self.scope.$('input#poActivity');
    self.ncActivityField = self.scope.$('input#ncActivity');

    //Blended Rating
    self.overallOneMonthField = self.scope.$('input#overall1Month');
    self.deliveryOneMonthField = self.scope.$('input#delivery1Month');
    self.qualityOneMonthField = self.scope.$('input#quality1Month');

    self.overallThreeMonthField = self.scope.$('input#overall3Month');
    self.deliveryThreeMonthField = self.scope.$('input#delivery3Month');
    self.qualityThreeMonthField = self.scope.$('input#quality3Month');

    self.overallSixMonthField = self.scope.$('input#overall6Month');
    self.deliverySixMonthField = self.scope.$('input#delivery6Month');
    self.qualitySixMonthField = self.scope.$('input#quality6Month');

    self.overallTwelveMonthField = self.scope.$('input#overall12Month');
    self.deliveryTwelveMonthField = self.scope.$('input#delivery12Month');
    self.qualityTwelveMonthField = self.scope.$('input#quality12Month');
};
module.exports = new CurrentRating();
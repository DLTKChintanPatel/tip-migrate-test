//Current Rating Tab of Supplier Master page
var supplierMaster = requirePO('SupplierMaster');
var CurrentRating = function () {
    var self = this;
    self.parent = supplierMaster;
    self.name = self.parent.name + ".CurrentRating";
    self.link = self.parent.currentRatingTab;
    self.url = self.parent.currentRatingUrl;
    self.scope = self.parent.scope.$('smcurrentrating');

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
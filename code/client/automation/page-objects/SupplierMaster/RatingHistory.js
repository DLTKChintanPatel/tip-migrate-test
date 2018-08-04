//Rating History Tab of Supplier Master page
var supplierMaster = requirePO('SupplierMaster');
var RatingHistory = function () {
    var self = this;
    self.parent = supplierMaster;
    self.name = self.parent.name + ".RatingHistory";
    self.link = self.parent.ratingHistoryTab;
    self.url = self.parent.ratingHistoryUrl;
    self.scope = self.parent.scope.$('smratinghistory');

    self.ratingHistoryGrid = self.scope.$('div#smRatingHistoryGridContainer');
};
module.exports = new RatingHistory();
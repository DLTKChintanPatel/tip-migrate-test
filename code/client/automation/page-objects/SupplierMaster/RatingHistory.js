//Rating History Tab of Supplier Master page
var supplierMaster = require('../SupplierMaster.js');
var RatingHistory = function () {
    var self = this;
    self.name = "RatingHistory";
    self.url = supplierMaster.ratingHistoryUrl;
    self.scope = supplierMaster.scope.$('div#SMRatingHistoryParentId');

    self.ratingHistoryGrid = self.scope.$('div#smRatingHistoryGridContainer');
};
module.exports = new RatingHistory();
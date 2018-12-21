'use strict';
var viewmonthlyresults = requirePO('ViewMonthlyResults');
var ByCommodityCode = function() {
    var self = this;
    self.parent = viewmonthlyresults;
    self.name = self.parent.name + '.ByCommodityCode';
    self.url = self.parent.byCommodityCodeUrl;
    self.scope = $('bycommoditycode');
    self.link = self.parent.byCommodityCodeLink;

    self.monthField = self.scope.$('input#month');
    self.yearField = self.scope.$('input#year');
    self.commodityCodeField = self.scope.$('input#commodity');

    self.byCommodityCodeGrid = self.scope.$('div#byCommodityCodeGridView');
}
module.exports = new ByCommodityCode();
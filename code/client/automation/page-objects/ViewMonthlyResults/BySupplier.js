'use strict';
var viewmonthlyresults = requirePO('ViewMonthlyResults');
var BySupplier = function() {
    var self = this;
    self.parent = viewmonthlyresults;
    self.name = self.parent.name + '.BySupplier';
    self.url = self.parent.bySupplierUrl;
    self.scope = $('bysupplier');
    self.link = self.parent.bySupplierTab;

    self.monthField = self.scope.$('input#month');
    self.yearField = self.scope.$('input#year');

    self.bySupplierGrid = self.scope.$('div#bySupplierGridView');
}
module.exports = new BySupplier();
'use strict';
var viewmonthlyresults = requirePO('ViewMonthlyResults');
var SupplierList = function() {
    var self = this;
    self.parent = viewmonthlyresults;
    self.name = self.parent.name + '.SupplierList';
    self.url = self.parent.supplierListUrl;
    self.scope = $('suppliergridview');
    self.link = self.parent.supplierListTab;

    self.supplierListGrid = self.scope.$('div#supplierGridViewGridView');
    //Clicking a supplier from the grid takes you to the By Supplier tab
}
module.exports = new SupplierList();
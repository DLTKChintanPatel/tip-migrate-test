//Receiving Tab of Supplier Category page
var supplierCategory = require('../SupplierCategory.js');
var List = function () {
    var self = this;
    self.name = "List";
    self.url = '';
    self.scope = supplierCategory.scope.$('div#list');

    self.supplierCategoryGrid = self.scope.$('tipgrid[gridcontainer="vm.categoryListGridContainer"]');

    self.selectSupplierCategory = function(category) {
        self.supplierCategoryGrid.element(by.xpath('//tr//td[contains(text(), "' + category + '")]')).click();
    };
};
module.exports = new List();
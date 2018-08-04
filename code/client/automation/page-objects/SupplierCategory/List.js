//Receiving Tab of Supplier Category page
var supplierCategory = requirePO('SupplierCategory');
var List = function () {
    var self = this;
    self.parent = supplierCategory;
    self.name = self.parent.name + ".List";
    self.link = self.parent.listTab;
    self.scope = self.parent.scope.element(by.xpath('//div[contains(@id, "list") and contains(@style, "display: block;")]'));

    self.supplierCategoryGrid = self.scope.$('tipgrid[gridcontainer="vm.categoryListGridContainer"]');

    self.selectSupplierCategory = function(category) {
        self.supplierCategoryGrid.element(by.xpath('//tr//td[contains(text(), "' + category + '")]')).click();
    };
};
module.exports = new List();
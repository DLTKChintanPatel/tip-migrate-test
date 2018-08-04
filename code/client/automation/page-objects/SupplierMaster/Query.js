//Query Tab of Supplier Master page
var supplierMaster = requirePO('SupplierMaster');
var Query = function () {
    var self = this;
    self.parent = supplierMaster;
    self.name = self.parent.name + ".Query";
    self.link = self.parent.queryTab;
    self.url = self.parent.queryUrl;
    self.scope = self.parent.scope.$('supplierquery');

    self.supplierMasterGrid = self.scope.$('div#smListGridContainer');
    //Query Builder Header
    self.queryBuilder = self.scope.$('div#panel1');
        self.expandCollapseQueryBuilder = self.queryBuilder.$('a[data-toggle="collapse"][data-target="#collapseOne"]');
        self.saveQueryButton = self.queryBuilder.$('button[ng-click="vm.openSaveQueryModal();"]');
        self.deleteQueryButton = self.queryBuilder.$('button[ng-click="vm.openDeleteQueryModal();"]');
        self.selectQueryDropdown = self.queryBuilder.$('select[ng-model="vm.selectQueryId"]');
        self.defaultQueryCheckbox = self.queryBuilder.$('input#defaultQueryInQueryBuilder');
        self.activeQueryCheckbox = self.queryBuilder.$('input[ng-model="vm.isStatusActive"]');
        self.newQueryButton = self.queryBuilder.$('button[ng-click="vm.addCondition()"]');
        //Will need to dynamically generate and list the query condition dropdowns, criteria fields, and criteria delete buttons since you can keep adding new rows.
        self.clearFiltersButton = self.queryBuilder.$('button[ng-click="vm.clearFilters()"]');
        self.applyButton = self.queryBuilder.$('button[ng-click="vm.applyQuery()"]');
};
module.exports = new Query();
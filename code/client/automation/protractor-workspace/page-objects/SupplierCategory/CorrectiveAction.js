//Corrective Action Tab of Supplier Category page
var supplierCategory = requirePO('SupplierCategory');
var CorrectiveAction = function () {
    var self = this;
    self.parent = supplierCategory;
    self.name = self.parent.name + ".CorrectiveAction";
    self.link = self.parent.correctiveActionTab;
    self.scope = self.parent.scope.element(by.xpath('//div[contains(@id, "correctiveAction") and contains(@style, "display: block;")]'));


    self.pointsPerCaGeneratedField = self.scope.$('input[ng-model="vm.caPoints"]');
    self.pointsPerLateResponseField = self.scope.$('input[ng-model="vm.caLatePoints"]');
    self.pointsPerLateActionField = self.scope.$('input[ng-model="vm.caLateFlwPnts"]');
    self.includeLateTasksCheckbox = self.scope.$('input[ng-model="vm.includeLateTasks"]');

    self.previousTabLink = self.scope.$('a[onclick="openTab(event, \'general\')"]');
    self.nextTabLink = self.scope.$('a[onclick="openTab(event, \'receiving\')"]');
};
module.exports = new CorrectiveAction();
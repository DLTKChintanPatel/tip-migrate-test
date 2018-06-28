//Corrective Action Tab of Supplier Category page
var supplierCategory = require('../SupplierCategory.js');
var CorrectiveAction = function () {
    var self = this;
    self.name = "CorrectiveAction";
    self.url = '';
    self.scope = supplierCategory.scope.$('div#correctiveAction');

    self.pointsPerCaGeneratedField = self.scope.$('input[ng-model="vm.caPoints"]');
    self.pointsPerLateResponseField = self.scope.$('input[ng-model="vm.caLatePoints"]');
    self.pointsPerLateActionField = self.scope.$('input[ng-model="vm.caLateFlwPnts"]');
    self.includeLateTasksCheckbox = self.scope.$('input[ng-model="vm.includeLateTasks"]');

    self.previousTabLink = self.scope.$('a[onclick="openTab(event, \'general\')"]');
    self.nextTabLink = self.scope.$('a[onclick="openTab(event, \'receiving\')"]');
};
module.exports = new CorrectiveAction();
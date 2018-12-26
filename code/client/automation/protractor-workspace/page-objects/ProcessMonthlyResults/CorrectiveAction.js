var processMonthlyResults = requirePO('ProcessMonthlyResults');

var CorrectiveAction = function () {
    var self = this;
    self.parent = processMonthlyResults;
    self.name = self.parent.name + ".CorrectiveAction";
    self.link = self.parent.correctiveActionTab;
    self.url = self.parent.correctiveActionUrl;
    self.scope = self.parent.scope.$('pmrcorrectiveaction');
    self.correctiveActionGrid = self.scope.$('tipgrid[results="vm.domain.caTransactionsData"]');

    self.correctiveActionsField = self.scope.$('input[ng-model="vm.domain.caRate.demerit.qtyTotal"]');
    self.lateActionsField = self.scope.$('input[ng-model="vm.domain.caRate.demerit.lateAction"]');
    self.lateResponsesField = self.scope.$('input[ng-model="vm.domain.caRate.demerit.lateResponse"]');
    self.lateTasksField = self.scope.$('input[ng-model="vm.domain.caRate.demerit.taskPlanLateAction"]');
    self.totalCaPenaltyField = self.scope.$('input[ng-model="vm.domain.caRate.demerit.result"]');
    self.trueCaRatingField = self.scope.$('input#trueCARating[ng-model="vm.domain.caRate.result"]');
    self.finalCaRatingField = self.scope.$('input#finalCARating[ng-model="vm.domain.caRate.result"]');
    self.perCorrectiveActionField = self.scope.$('input[ng-model="vm.domain.settings.caPoints"]');
    self.perLateActionField = self.scope.$('input[ng-model="vm.domain.settings.caLateFlwPnts"]');
    self.perLateResponseField = self.scope.$('input[ng-model="vm.domain.settings.caLatePoints"]');
    self.includeLateCheckbox = self.scope.$('input[ng-checked="vm.domain.settings.includeLateTasks == \'T\'"]');
};
module.exports = new CorrectiveAction();
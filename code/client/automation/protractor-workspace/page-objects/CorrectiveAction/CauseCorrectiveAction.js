// LINT_TAG 907C2CCF34E0C46C15BA1D41EB4BCD05081748B3C132293A2136395987D99D43
'use strict';
var correctiveAction = requirePO('CorrectiveAction');

var CauseCorrectiveAction = function () {
    var self = this;
    self.parent = correctiveAction;
    self.name = self.parent.name + '.CauseCorrectiveAction';
    self.link = self.parent.causeCorrectiveActionTab;
    self.title = browser.params.appTitle;
    self.url = self.parent.causeCorrectiveActionUrl;
    self.scope = self.parent.scope.$('cacausecorrectiveaction');

   self.dropdownComboDiv = 'div[@ng-if="vm.element.elementType == \'dropdownInputCombo\'"]';
   // self.codeWithDescriptionDiv = 'div[@ng-if="vm.element.elementType == \'codeWithDescription\'"]';
    //Common buttons:
    self.firstButton = self.scope.$('button[ng-click="vm.clickFirst()"]');
    self.previousButton = self.scope.$('button[ng-click="vm.clickPrevious()"]');
    self.nextButton = self.scope.$('button[ng-click="vm.clickNext()"]');
    self.lastButton = self.scope.$('button[ng-click="vm.clickLast()"]');
    self.cancelButton = self.scope.$('button[ng-click="vm.clickCancel()"]');
    self.standardTextButton = self.scope.$('button[ng-click="vm.showStandardText()"]');
    self.taskPlanningButton = self.scope.$('button[ng-click="vm.openTaskPlanning()"]');

    //General section:
    self.letterField = self.scope.$('input#caLetter');
    self.highestLetterField = self.scope.$('input#letterHighest');
    self.revisedByField = self.scope.$('input#revisedBy');
    self.dateRevisedField = self.scope.$('input#revisedDate');
    self.actionDueDateField = self.scope.$('input#actionDueDate');
    self.causeCodeDropdown = self.scope.$('select#causeCode');
    self.causeCodeField = self.scope.element(by.xpath('//input[ancestor::' + self.dropdownComboDiv + '//select[@id="causeCode"]]'));
    self.caCodeDropdown = self.scope.$('select#correctCode');
    self.caCodeField = self.scope.element(by.xpath('//input[ancestor::' + self.dropdownComboDiv + '//select[@id="correctCode"]]'));
    self.costOfQualityField = self.scope.$('input#costOfQuality');
    self.preventiveActionCheckbox = self.scope.$('input#preventiveAction');
    self.correctiveActionCheckbox = self.scope.$('input#correctiveAction');
    self.taskPlanningRequiredCheckbox = self.scope.$('input#detailTaskPlanReq');

    self.subtierSupplierDropdown = self.scope.$('select#subtierSupplier');

    self.rootCauseAnalysisField = self.scope.$('textarea#causeDescription');

    self.correctiveActionDescriptionField = self.scope.$('textarea#correctiveActionDescription');

    self.preventiveActionDescriptionField = self.scope.$('textarea#preventiveActionDescription');
};
module.exports = new CauseCorrectiveAction();
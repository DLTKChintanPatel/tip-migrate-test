// LINT_TAG 188709E3E85F9B077DDD38A0BD8419584BD85EBB0B2E25A4A13A6FB2484AF342
'use strict';
var correctiveAction = requirePO('CorrectiveAction');

var Discrepancy = function () {
    var self = this;
    self.parent = correctiveAction;
    self.name = self.parent.name + '.Discrepancy';
    self.link = self.parent.discrepancyTab;
    self.title = browser.params.appTitle;
    self.url = self.parent.discrepancyUrl;
    self.scope = self.parent.scope.$('cadiscrepancy');

    self.dropdownComboDiv = 'div[@ng-if="vm.element.elementType == \'dropdownInputCombo\'"]';
   //self.codeWithDescriptionDiv = 'div[@ng-if="vm.element.elementType == \'codeWithDescription\'"]';
    //Common buttons:
    self.firstButton = self.scope.$('button[ng-click="vm.clickFirst()"]');
    self.previousButton = self.scope.$('button[ng-click="vm.clickPrevious()"]');
    self.nextButton = self.scope.$('button[ng-click="vm.clickNext()"]');
    self.lastButton = self.scope.$('button[ng-click="vm.clickLast()"]');
    self.newButton = self.scope.$('button[ng-click="vm.clickAdd()"]');
    self.deleteButton = self.scope.$('button[ng-click="vm.clickDelete()"]');
    self.cancelButton = self.scope.$('button[ng-click="vm.clickCancel()"]');
    self.standardTextButton = self.scope.$('button[ng-click="vm.showStandardText()"]');

    //General section:
    self.letterField = self.scope.$('input#caLetter');
    self.highestLetterField = self.scope.$('input#letterHighest');
    self.revisedByField = self.scope.$('input#revisedBy');
    self.dateRevisedField = self.scope.$('input#revisedDate');
    self.categoryCodeDropdown = self.scope.$('select#caCategory');
    self.categoryCodeField = self.scope.element(by.xpath('//input[ancestor::' + self.dropdownComboDiv + '//select[@id="caCategory"]]'));
    self.processCodeDropdown = self.scope.$('select#processCode');
    self.processCodeField = self.scope.element(by.xpath('//input[ancestor::' + self.dropdownComboDiv + '//select[@id="processCode"]]'));
    self.defectLocationDropdown = self.scope.$('select#defectLocation');
    self.discrepancyDescriptionField = self.scope.$('textarea#descriptionText');
};
module.exports = new Discrepancy();
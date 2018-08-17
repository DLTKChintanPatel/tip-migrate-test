'use strict';
var correctiveAction = requirePO('CorrectiveAction');

var Closure = function () {
    var self = this;
    self.parent = correctiveAction;
    self.name = self.parent.name + '.Closure';
    self.link = self.parent.closureTab;
    self.title = browser.params.appTitle;
    self.url = self.parent.closureUrl;
    self.scope = self.parent.scope.$('caclosure');

    //Common buttons:
    self.firstButton = self.scope.$('button[ng-click="vm.clickFirst()"]');
    self.previousButton = self.scope.$('button[ng-click="vm.clickPrevious()"]');
    self.nextButton = self.scope.$('button[ng-click="vm.clickNext()"]');
    self.lastButton = self.scope.$('button[ng-click="vm.clickLast()"]');
    self.cancelButton = self.scope.$('button[ng-click="vm.clickCancel()"]');

    //Fields:
    self.letterField = self.scope.$('input#caLetter');
    self.highestLetterField = self.scope.$('input#letterHighest');
    self.revisedByField = self.scope.$('input#revisedBy');
    self.dateRevisedField = self.scope.$('input#revisedDate');
    self.closureCommentsField = self.scope.$('textarea#closureComment');
};
module.exports = new Closure();
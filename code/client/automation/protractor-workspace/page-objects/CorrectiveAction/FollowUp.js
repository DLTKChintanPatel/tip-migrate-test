'use strict';
var correctiveAction = requirePO('CorrectiveAction');

var FollowUp = function () {
    var self = this;
    self.parent = correctiveAction;
    self.name = self.parent.name + '.FollowUp';
    self.link = self.parent.followUpTab;
    self.title = browser.params.appTitle;
    self.url = self.parent.followUpUrl;
    self.scope = self.parent.scope.$('cafollowup');

    self.standardTextButton = self.scope.$('button[ng-click="vm.showStandardText()"]');
    self.taskPlanningButton = self.scope.$('button[ng-click="vm.openTaskPlanning()"]');

    //Follow Up section:
    self.verifiedCheckbox = self.scope.$('input#caFlwOk');
    self.dateRevisedField = self.scope.$('input#flwDateModified');
    self.dateVerifiedField = self.scope.$('input#caFlwDate');
    self.verifiedByField = self.scope.$('input#caFlwWho');
    self.dateActionDueField = self.scope.$('input#caFlwActionDue');
    self.revisedByField = self.scope.$('input#flwWhoModified');
    self.followUpCommentsField = self.scope.$('textarea#followupText');

    //Re-inspection Result section:
    self.onHandField = self.scope.$('input#caReinOh');
    self.acceptedField = self.scope.$('input#caReinAcc');
    self.discrepantField = self.scope.$('input#caReinDiscr');

    //Effectivity section:
    self.dateEffectiveField = self.scope.$('input#caDateEff');
    self.quantityEffectiveField = self.scope.$('input#caEffectQty');
    self.unitEffectiveField = self.scope.$('input#caEffectUnit');
};
module.exports = new FollowUp();
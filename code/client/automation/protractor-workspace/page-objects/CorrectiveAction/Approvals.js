'use strict';
var correctiveAction = requirePO('CorrectiveAction');

var Approvals = function () {
    var self = this;
    self.parent = correctiveAction;
    self.name = self.parent.name + '.Approvals';
    self.link = self.parent.approvalsTab;
    self.title = browser.params.appTitle;
    self.url = self.parent.approvalsUrl;
    self.scope = self.parent.scope.$('caapprovals');

    self.addRequirementButton = self.scope.$('button[ng-click="vm.addRequirement()"]');
    self.markNotApplicableButton = self.scope.$('button[ng-click="vm.markNotAppli()"]');
    self.markAsApprovedButton = self.scope.$('button[ng-click="vm.markAsApprove()"]');
    self.commentsButton = self.scope.$('button[ng-click="vm.addMemoText()"]');

    self.approvalsGrid = self.scope.$('div#caApprovalsGridContainer');

    self.memoField = self.scope.$('textarea#instructionsMemo');
};
module.exports = new Approvals();
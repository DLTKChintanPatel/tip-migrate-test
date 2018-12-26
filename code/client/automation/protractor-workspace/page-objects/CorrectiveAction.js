'use strict';
// var correctiveAction = requirePO('MegaMenu/Modals/CorrectiveAction');
var sideBar = requirePO('MegaMenu/SideBar');

var CorrectiveAction = function () {
    var self = this;
    self.name = 'CorrectiveAction';
    self.parent = sideBar;
    self.link = self.parent.correctiveActionLink;
    self.title = browser.params.appTitle;
    self.url = browser.params.baseUrl + browser.params.appUrl + 'correctiveaction/';
    self.scope = $('correctiveaction');
    
    //Common elements:
    //Use .getText() for these top fields; getAttribute('value') returns null
    self.caNumberField = self.scope.$('div[ng-attr-title="{{vm.canumber}}"]');
    //Not sure if the index of 0 in the vm.vari[0][vm.caStats] below is static or dynamic...
    self.statusField = self.scope.$('div[ng-attr-title="{{vm.vari[0][vm.caStatus]}}"]');
    self.assignedToField = self.scope.$('div[ng-attr-title="{{vm.caWhoResp}}"]');

    self.openAssignedToButton = self.scope.$('a.open-assignTo');
    self.openDetailsButton = self.scope.$('a.open-detail');

    self.firstButton = self.scope.$('button[ng-click="vm.firstRecord()"]');
    self.previousButton = self.scope.$('button[ng-click="vm.prevRecord()"]');
    self.nextButton = self.scope.$('button[ng-click="vm.nextRecord()"]');
    self.lastButton = self.scope.$('button[ng-click="vm.lastRecord()"]');
    self.newButton = self.scope.$('button[ng-click="vm.createCorrectiveAction()"]');
    self.deleteButton = self.scope.$('button[title="Delete"]'); // This button does not have an NG-Click attribute, so I'm assuming it's disabled for now.
    self.saveButton = self.scope.$('button[ng-click="vm.saveChanges()"]');
    self.cancelButton = self.scope.$('button[ng-click="vm.cancelChanges()"]');
    self.auditTrailButton = self.scope.$('button[ng-click="vm.showAuditTrail(\'CA\', vm.casn)"]'); // Not sure if the arguments passed in the ng-click are static or not.
    self.downloadReportButton = self.scope.$('button[ng-click="vm.downloadReport()"]');

    self.reassignButton = self.scope.$('button[ng-click="vm.reassignCaPrompt()"]');
    self.processButton = self.scope.$('button[ng-click="vm.process()"]');
    
    //Alternates:
    //self.assignedToField = self.scope.$('div[ng-attr-title="{{vm.vari[0].ASSIGNED_TO}}"]');
    //self.openAssignedToButton = self.scope.$('a[ng-click="vm.drilldownAssignedTo()"]');
    //self.auditTrailButton = self.scope.$('button[title="Audit Trail"]');

    //Tabs/URLs:
    self.uiConfigurationTab = self.scope.$('li#caTypeList');
    self.uiConfigurationUrl = self.url + 'catypelist';
    self.listTab = self.scope.$('li#caTypeList');
    self.listUrl = self.url + 'calist';
    self.identificationTab = self.scope.$('li#caIdentification');
    self.identificationUrl = self.url + 'caidentification';
    self.discrepancyTab = self.scope.$('li#caDiscrepancy');
    self.discrepancyUrl = self.url + 'cadiscrepancy';
    self.causeCorrectiveActionTab = self.scope.$('li#caCauseCorrectiveAction');
    self.causeCorrectiveActionUrl = self.url + 'cacausecorrectiveaction';
    self.approvalsTab = self.scope.$('li#caApprovals');
    self.approvalsUrl = self.url + 'caapprovals';
    self.followUpTab = self.scope.$('li#caFollowUp');
    self.followUpUrl = self.url + 'cafollowup';
    self.closureTab = self.scope.$('li#caClosure');
    self.closureUrl = self.url + 'caclosure';
};
module.exports = new CorrectiveAction();
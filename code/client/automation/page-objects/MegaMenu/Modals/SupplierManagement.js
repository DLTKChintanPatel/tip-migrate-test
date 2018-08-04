'use strict';
var sideBar = requirePO('MegaMenu/SideBar');
var SupplierManagement = function() {
    var self = this;
    self.parent = sideBar;
    self.name = self.parent.name + '.SupplierManagement';
    //Use this format for all other Mega Menu modals. If you don't ensure the div#megaMenu is being displayed as Style: Block,
    //then the scope will always be present after opening that submenu the first time, causing navigation to fail.
    self.scope = $('div#megaMenu[style="display: block;"]').element(by.xpath("//div[contains(@class, 'modal-body') and contains(.//div, 'Supplier Management')]"));
    self.link = self.parent.supplierManagementLink;

    //Process section:
    self.bidCalculatorLink = self.scope.$('a[ui-sref="app.suppliermanagement.bidcalculator"]');
    self.letterDistributionLink = self.scope.$('a[ui-sref="app.suppliermanagement.letterdistribution"]');
    self.processMonthlyResultsLink = self.scope.$('a[ui-sref="app.processmonthlyresults.receivingdelivery"]');
    self.supplierMasterLink = self.scope.$('a[ui-sref="app.suppliermaster.supplierquery"]');
    self.supplierRecoveryLink = self.scope.$('a[ui-sref="app.suppliermanagement.supplierrecovery"]');
    self.viewMonthlyResultsLink = self.scope.$('a[ui-sref="app.suppliermanagement.viewmonthlyresults.suppliergridview"]');

    //Reports section: (empty for now)

    //Administration section: (empty for now)

    //Code Maintenance section:
    self.capabilityCodeLink = self.scope.$('a[ui-sref="app.codemaintenance.capabilitycode"]');
    self.qualitativeIndicatorLink = self.scope.$('a[ui-sref="app.codemaintenance.qualitativeindicator"]');
    self.supplierTypeLink = self.scope.$('a[ui-sref="app.codemaintenance.suppliertype"]');
    self.supplierStatusLink = self.scope.$('a[ui-sref="app.codemaintenance.supplierstatus"]');
    self.surveyApprovalClassLink = self.scope.$('a[ui-sref="app.codemaintenance.surveyapproval"]');

    //General section: (empty for now)

    //Set Up section:
    self.supplierCategoryLink = self.scope.$('a[ui-sref="app.suppliercategory"]');
    self.supplierLetterTypeLink = self.scope.$('a[ui-sref="app.suppliermanagement.suppliercommadmin.letterlist"]');
}
module.exports = new SupplierManagement();
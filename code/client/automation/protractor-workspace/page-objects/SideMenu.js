var SideMenu = function() {
    var self = this;
    self.name = 'SideMenu';
    self.scope = $('ul#sideBarMenu');
    //Obviously still need to add the URLs for anything other than PMR
    self.sideBarTogglerButton = self.scope.$('.sidebar-toggler');
    self.dashboardLink = self.scope.$('a[ui-sref="app.wolist"]');
        //Dashboard Sub-Menu:
        self.expandDashboardLink = self.scope.$('span[ng-if="vm.allowDashboardConfig"]');
        self.dataManagerLink = self.scope.$('a[ui-sref="app.wolistdataManager"]');
        self.chartWizardLink = self.scope.$('a[ui-sref="app.wolistchartWizard"]');
    self.auditManagementLink = self.scope.$('a[ui-sref="app.auditprocess.auditlist"]');
    self.correctiveActionLink = self.scope.$('a[ui-sref="app.correctiveaction.calist"]');
    self.nonconformanceLink = self.scope.$('a[ui-sref="app.nonconformance.nclist"]');
    self.sourceInspectionLink = self.scope.$('a[ui-sref="app.sourceinspection.sourcelist"]');
    self.supplierMasterLink = self.scope.$('a[ui-sref="app.suppliermaster.supplierquery"]');
    self.letterDistributionLink = self.scope.$('a[ui-sref="app.suppliermanagement.letterdistribution"]');
    self.processMonthlyResultsLink = self.scope.$('a[ui-sref="app.processmonthlyresults.receivingdelivery"]');
    self.purchasingDetailLink = self.scope.$('a[ui-sref="app.suppliermanagement.purchasingdetail.gridview"]');
    self.supplierRecoveryLink = self.scope.$('a[ui-sref="app.suppliermanagement.supplierrecovery"]');
    self.viewMonthlyResultsLink = self.scope.$('a[ui-sref="app.suppliermanagement.viewmonthlyresults.suppliergridview"]');
    self.documentViewerLink = self.scope.$('a[ui-sref="app.documentviewer.documentviewerquery"]');
    self.deviceApprovalLink = self.scope.$('a[ui-sref="app.deviceapproval"]');
    self.riskManagementActionLink = self.scope.$('a[ui-sref="app.riskmanagement.rsklist"]');
    //Below link has since been removed?
    // self.shopFloorLink = self.scope.$('a[ui-sref=""]');

    //Expand/Collapse functions aren't properly checking; need to rework/fix
    //Reworked - need to check the fix

    //From user: https://stackoverflow.com/users/393005/sergey-k
    //on StackOverflow question: https://stackoverflow.com/questions/20268128/how-to-test-if-an-element-has-class-using-protractor
    var hasClass = function (element, cls) {
        return element.getAttribute('class').then(function (classes) {
            return classes.split(' ').indexOf(cls) !== -1;
        });
    };
    // expect(hasClass(element(by.name('getoffer')), 'ngDirty')).toBe(true);


    self.expand = function() {
        self.scope.getAttribute('class').then(function(text) {
            if(text.includes('closed')) {
            //if($('#sideMenu.page-sidebar-menu-closed').isPresent() == true) {
                self.sideBarTogglerButton.click();
            } else {
                console.log('Side Bar Menu is already open.');
            }
        });
    };

    //Collapse function not working; it is clicking even when the menu is already collapsed
    self.collapse = function() {
        self.scope.getAttribute('class').then(function(text) {
            if(!text.includes('closed')) {
            //if($('#sideMenu.page-sidebar-menu-closed').isPresent() == true) {
                self.sideBarTogglerButton.click();
            } else {
                console.log('Side Bar Menu is already closed.');
            }
        });
    };
};
module.exports = new SideMenu();
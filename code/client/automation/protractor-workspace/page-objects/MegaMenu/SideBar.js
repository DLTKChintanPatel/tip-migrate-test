'use strict';
var header = requirePO('MegaMenu/Header');
var SideBar = function() {
    var self = this;
    self.name = 'SideBar';
    //Sort of, not quite fix for mega menu loading time issue since it seems to load this link later than a lot of the others:
    // self.scope = element(by.xpath('//ul[contains(@id, "sideBarMenu")][//li/a/@ng-click = "vm.megaMenu(\'CA\')"]'));
    self.scope = $('ul#sideBarMenu');

    self.favoritesLink = self.scope.$('a[ng-click="vm.megaMenu(\'Favorites\')"]');
    self.masterDataLink = self.scope.$('a[ng-click="vm.megaMenu(\'MASTER_DATA\')"]');
    self.accessControlLink = self.scope.$('a[ng-click="vm.megaMenu(\'AC\')"]');
    self.auditManagementLink = self.scope.$('a[ng-click="vm.megaMenu(\'AM\')"]');
    // self.correctiveActionLink = self.scope.$('a[ng-click="vm.megaMenu(\'CA\')"]');
    self.correctiveActionLink = self.scope.$('a[ui-sref="app.correctiveaction.calist"]');
    self.complaintHandlingLink = self.scope.$('a[ng-click="vm.megaMenu(\'CH\')"]');
    self.documentManagementLink = self.scope.$('a[ng-click="vm.megaMenu(\'DM\')"]');
    self.gageToolManagementLink = self.scope.$('a[ng-click="vm.megaMenu(\'GTM\')"]');
    self.inProcessInspectionLink = self.scope.$('a[ng-click="vm.megaMenu(\'IPI\')"]');
    self.nonconformanceLink = self.scope.$('a[ng-click="vm.megaMenu(\'NC\')"]');
    self.riskManagementLink = self.scope.$('a[ng-click="vm.megaMenu(\'RSK\')"]');
    //Some of the menu items, like receivingInspection, seem to just repeat others for now.
    //I'm assuming this will change over time and will get fixed in my POs when they're fixed in the app.
    self.receivingInspectionLink = self.scope.$('a[ng-click="vm.megaMenu(\'IPI\')"]');
    self.serializedTestAndInspectionLink = self.scope.$('a[ng-click="vm.megaMenu(\'CM\')"]');
    self.statisticalProcessControlLink = self.scope.$('a[ng-click="vm.megaMenu(\'SPC\')"]');
    self.supplierManagementLink = self.scope.$('a[ng-click="vm.megaMenu(\'SM\')"]');
    self.trainingManagementLink = self.scope.$('a[ng-click="vm.megaMenu(\'TM\')"]');
    self.processToCommonRelationLink = self.scope.$('a[ui-sref="app.processtocommonrelation.processtocommonquery"]');

    self.expand = function() {
        self.scope.getAttribute('class').then(function(classes) {
            classes.includes('page-sidebar-menu-closed') ? header.sideBarToggleLink.click() : console.log('Side bar already expanded.');
        });
    };

    self.collapse = function() {
        self.scope.getAttribute('class').then(function(classes) {
            (!classes.includes('page-sidebar-menu-closed')) ? header.sideBarToggleLink.click() : console.log('Side bar already collapsed.');
        });
    };

    self.getLabel = function(menuItem) {
        return menuItem.$('span.title').getAttribute('value');
    };
}
module.exports = new SideBar();
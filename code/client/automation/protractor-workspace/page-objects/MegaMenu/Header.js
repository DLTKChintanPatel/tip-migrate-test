'use strict';
var Header = function () {
    var self = this;
    self.name = 'Header';
    self.scope = $('div.navbar-fixed-top');

    self.sideBarToggleLink = self.scope.$('a.sidebar-toggler');
    self.documentViewerLink = self.scope.$('a[ui-sref="app.documentviewer.documentviewerquery"]');
    self.businessUnitInfoLink = self.scope.$('a[ng-click="vm.showBusinessUnitInfo()"]');
    self.chartWizardLink = self.scope.$('a[ui-sref="app.wolistchartWizard"]');
    self.dashboardLink = self.scope.$('a[ui-sref="dashboard"]');
    self.settingsLink = self.scope.$('a#dropdownAnchor');

    self.topMenu = self.scope.$('div#topNavMenu');
    self.notificationBar = self.scope.$('#header_notification_bar');
    self.userInfo = self.notificationBar.$('div.header-user-info');
}
module.exports = new Header();

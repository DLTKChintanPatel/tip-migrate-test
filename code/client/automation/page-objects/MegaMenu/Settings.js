'use strict';
var header = requirePO('MegaMenu/Header');

var Settings = function() {
    var self = this;
    self.name = "SettingsMenu";
    self.parent = header;
    self.link = self.parent.settingsLink;
    //TODO: Probably need to tweak syntax of below element finder as it is probably incorrect
    self.scope = self.parent.scope.$('li.dropdown-user.dropdown.open');
    
    self.aboutLink = self.scope.$('a[ng-click="vm.openAboutModal()"]');
    self.changeBusinessUnitLink = self.scope.$('a[ng-click="vm.changeBU()"]');
    self.changeLanguageLink = self.scope.$('a[ng-click="vm.changeLANG()"]');
    self.changePasswordLink = self.scope.$('a[ng-click="vm.cleanData()"]');
    self.enableLanguageLink = self.scope.$('a[ng-click="vm.enableLanguage()"]');
    self.preferenceLink = self.scope.$('[ng-click="vm.userPreference()"]');
    self.logOutLink = self.scope.$('a[ng-click="vm.logout()"]');
}
module.exports = new Settings();
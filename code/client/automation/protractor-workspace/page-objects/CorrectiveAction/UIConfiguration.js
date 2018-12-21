'use strict';
var correctiveAction = requirePO('CorrectiveAction');

var UIConfiguration = function () {
    var self = this;
    self.parent = correctiveAction;
    self.name = self.parent.name + '.UIConfiguration';
    self.link = self.parent.uiConfigurationTab;
    self.title = browser.params.appTitle;
    self.url = self.parent.uiConfigurationUrl;
    self.scope = self.parent.scope.$('catypelist');
    self.listGrid = self.scope.$('div#caTypeListGridContainerUI');
};
module.exports = new UIConfiguration();
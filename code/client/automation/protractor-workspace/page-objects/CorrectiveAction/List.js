'use strict';
var correctiveAction = requirePO('CorrectiveAction');

var List = function () {
    var self = this;
    self.parent = correctiveAction;
    self.name = self.parent.name + '.List';
    self.link = self.parent.listTab;
    self.title = browser.params.appTitle;
    self.url = self.parent.listUrl;
    self.scope = self.parent.scope.$('calist');
    
    self.expandQueryBuilderButton = self.scope.$('a[ng-click="vm.isQueryBuilderExpanded = !vm.isQueryBuilderExpanded;"]');
    //TODO: Code common query builder class and user here
    self.listGrid = self.scope.$('div#caListGridContainer');
};
module.exports = new List();
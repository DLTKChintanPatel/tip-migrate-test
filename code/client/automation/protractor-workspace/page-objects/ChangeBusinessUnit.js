var ChangeBusinessUnitModal = function () {
    var self = this;
    self.name = 'ChangeBusinessUnitModal';
    //TODO: Uncomment these in once new Settings Menu gets mapped:
    //self.parent = settingsMenu;
    //self.link = self.parent.changeBusinessUnitLink;
    self.url = null;
    self.scope = $('div#selectBU');
    self.header = self.scope.$('div.modal-header.text-center');
    //For title, the value is set in self.title.getAttribute('title') or getText(), which is technically in a child div element
    self.title = self.header.$('.modal-title');
    self.setDefaultButton = self.scope.$('button#defaultBUBtn');
    self.cancelButton = self.scope.$('button[ng-click="vm.cancelBUModal()"]');
    self.submitButton = self.scope.$('button#submitBU');
    self.businessUnitTable = self.scope.$('div#gridContainerBU');
    self.exportIcon = self.scope.$('i.dx-icon-export-to');
    self.columnChooserIcon = self.scope.$('i.dx-icon-column-chooser');

    //Alternate Element Finders:
    //self.setDefaultButton = self.scope.$('button[ng-click="vm.setDefaultBU()"]');
    //self.submitButton = self.scope.$('button[ng-click="vm.newBUSubmit()"]');
};
module.exports = new ChangeBusinessUnitModal();
'use strict';
var viewmonthlyresults = requirePO('ViewMonthlyResults');
var ByPartNumber = function() {
    var self = this;
    self.parent = viewmonthlyresults;
    self.name = self.parent.name + '.ByPartNumber';
    self.url = self.parent.byPartNumberUrl;
    self.scope = $('bypartnumber');
    self.link = self.parent.byPartNumberTab;

    self.monthField = self.scope.$('input#month');
    self.yearField = self.scope.$('input#year');
    self.partNumberField = self.scope.$('input#part');

    self.byPartNumberGrid = self.scope.$('div#byPartNumberGridView');
}
module.exports = new ByPartNumber();
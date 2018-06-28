// var topMenu = require('./TopMenu.js');
// var sideMenu = require('./SideMenu.js');

var SupplierCategory = function () {
    var self = this;
    self.name = "SupplierCategory";
    self.url = browser.params.baseUrl + browser.params.appUrl + 'suppliercategory';
    self.title = browser.params.appTitle;

    //Navigation
    self.scope = $('suppliercategory.ng-scope');
    self.detailsButton = self.scope.$('a.open-detail');
    self.generalTab = self.scope.$('a#genTab');
    self.correctiveActionTab = self.scope.$('a#caTab');
    self.receivingTab = self.scope.$('a#recTab');
    self.nonconformanceTab = self.scope.$('a#ncTab');
    self.blendedRatingTab = self.scope.$('a#blendTab');
    self.validationTab = self.scope.$('a#valTab');
    self.reportingTab = self.scope.$('a#rptTab');
    self.poTab = self.scope.$('a#pordTab');
    self.qualitativeTab = self.scope.$('a#qualTab');
    self.commentsTab = self.scope.$('a#comTab');
    self.historyTab = self.scope.$('a#histTab');
    self.listTab = self.scope.$('a#lstTab');

    self.goTo = function() {
        browser.get(self.url);
    };

    self.select = function(element) {
        browser.wait(eval(element).click(), 5000);
    };
};
module.exports = new SupplierCategory();
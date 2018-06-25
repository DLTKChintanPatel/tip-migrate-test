// var topMenu = require('./TopMenu.js');
// var sideMenu = require('./SideMenu.js');

var SupplierCategory = function () {
    var self = this;
    self.name = "SupplierCategory";
    self.url = 'suppliercategory';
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

    //Receiving Tab
    self.receiving = self.scope.$('div#receiving');
        //Scale Factor
        self.rateMethodDropDown = self.receiving.$('select[ng-model="vm.winOrScaleDel"]');
        self.excludeReceiversField = self.receiving.$('input[ng-model="vm.recPurchaseTypes"]');
        //Delivery Window
        self.allowableDaysEarlyField = self.receiving.$('input[ng-model="vm.earlyShipDays"]');
        self.allowableDaysLateField = self.receiving.$('input[ng-model="vm.lateShipDays"]');
        //Date Type
        self.dateScheduledCheckbox = self.receiving.$('input[ng-change="vm.updateRecDate(\'dateScheduled\')"]');
        self.dateOriginallyPromisedCheckbox = self.receiving.$('input[ng-change="vm.updateRecDate(\'datePromised\')"]');
        self.dateMrpNeededCheckbox = self.receiving.$('input[ng-change="vm.updateRecDate(\'dateMRP\')"]');
        //Receivers with no Date
        self.ignoreBlankDatesRadio = self.receiving.$('input[ng-model="vm.nullDateOntime"][value="F"]');
        self.treatBlankDatesRadio = self.receiving.$('input[ng-model="vm.nullDateOntime"][value="T"]');
        //Quality Weighting
        self.qualityPiecesField = self.receiving.$('input[ng-model="vm.riWeightPieces"]');
        self.qualityLotsField = self.receiving.$('input[ng-model="vm.riWeightLots"]');
        //Delivery Weighting
        self.deliveryPiecesField = self.receiving.$('input[ng-model="vm.riDelivPieces"]');
        self.deliveryLotsField = self.receiving.$('input[ng-model="vm.riDelivLots"]');
        //Scale Factor div below is inside the tipgrid element; may have to refactor TipGrid.js......
        self.scopealeFactorGrid = self.receiving.$('div#recDeliveryGridContainer');


    //Comments Tab
    self.comments = self.scope.$('div#comments');
        self.commentsField = self.comments.$('textarea[ng-model="vm.comment"]');
        self.attachmentManagementButton = self.comments.$('button#attachment-management');
        self.attachmentListButton = self.comments.$('button#attachment-list');
        self.saveButton = self.comments.$('button[ng-click="vm.isSrSetupReadOnly || vm.validateAndSaveSrCategory()"]');

    self.goTo = function() {
        browser.get(browser.params.baseUrl + browser.params.appUrl + self.url);
    };

    self.select = function(element) {
        browser.wait(eval(element).click(), 5000);
    };
};
module.exports = new SupplierCategory();
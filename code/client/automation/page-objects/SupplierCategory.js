var topMenu = require('./TopMenu.js');
var sideMenu = require('./SideMenu.js');

var SupplierCategory = function () {
    var self = this;
    self.url = 'suppliercategory';
    self.title = browser.params.appTitle;

    //Navigation
    self.sc = $('suppliercategory.ng-scope');
    self.detailsButton = self.sc.$('a.open-detail');
    self.generalTab = self.sc.$('a#genTab');
    self.correctiveActionTab = self.sc.$('a#caTab');
    self.receivingTab = self.sc.$('a#recTab');
    self.nonconformanceTab = self.sc.$('a#ncTab');
    self.blendedRatingTab = self.sc.$('a#blendTab');
    self.validationTab = self.sc.$('a#valTab');
    self.reportingTab = self.sc.$('a#rptTab');
    self.poTab = self.sc.$('a#pordTab');
    self.qualitativeTab = self.sc.$('a#qualTab');
    self.commentsTab = self.sc.$('a#comTab');
    self.historyTab = self.sc.$('a#histTab');
    self.listTab = self.sc.$('a#lstTab');

    //Receiving Tab
    self.receiving = self.sc.$('div#receiving');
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
        self.scaleFactorGrid = self.receiving.$('div#recDeliveryGridContainer');


    //Comments Tab
    self.comments = self.sc.$('div#comments');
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
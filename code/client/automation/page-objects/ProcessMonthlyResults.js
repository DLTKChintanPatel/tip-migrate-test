'use strict';
var supplierManagement = requirePO('MegaMenu/Modals/SupplierManagement');

var ProcessMonthlyResults = function () {
    var self = this;
    self.name = 'ProcessMonthlyResults';
    self.parent = supplierManagement;
    self.link = self.parent.processMonthlyResultsLink;
    self.title = browser.params.appTitle;
    self.url = browser.params.baseUrl + browser.params.appUrl + 'processmonthlyresults/';
    self.scope = $('processmonthlyresults');
    
    //Data input section - Shown for all sub-tabs
    self.supplierId = self.scope.$('input[ng-model="vm.supplier"]');
    self.supplierDescription = self.scope.$('input[ng-model="vm.supplierDescription"]');

    self.bySupplierRadio = self.scope.$('input#bySupplier');
        self.supplierBySupplierField = self.scope.$('input#supplierBySupp');
        self.supplierDescriptionBySupplierField = self.scope.$('input#supplierDescriptionBySupplier');
    self.byPartNumberRadio = self.scope.$('input#byPartNumber');
        self.supplierByPartNumberField = self.scope.$('input#supplierByPartNum');
        self.supplierDescriptionByPartNumberField = self.scope.$('input#supplierDescriptionByPartNum');
        self.partNumberField = self.scope.$('input#partNumber');
    self.byCommodityCodeRadio = self.scope.$('input#byCommodityCode');
        self.supplierByCommodityCodeField = self.scope.$('input#supplierByCommodityCode');
        self.supplierDescriptionByCommodityCodeField = self.scope.$('input#supplierDescriptionByCommodityCode');
        self.commodityCodeField = self.scope.$('input#commodityCode');
    self.distributionGroupField = self.scope.$('input#distributionGroup');
    self.monthField = self.scope.$('input#ratingMonth');
    self.yearField = self.scope.$('input#ratingYear');
    self.fromDateField = self.scope.$('input#fromDate');
    self.toDateField = self.scope.$('input#toDate');
    self.calculateButton = self.scope.$('button[ng-click="vm.clickCalculate()"]');

    //Navigation
    self.receivingDeliveryTab = self.scope.$('a#receivingDeliveryTab');
    self.receivingDeliveryUrl = self.url+'receivingdelivery';
    self.receivingQualityTab = self.scope.$('a#receivingQualityTab');
    self.receivingQualityUrl = self.url+'receivingquality';
    self.poDeliveryTab = self.scope.$('a#poDeliveryTab');
    self.poDeliveryUrl = self.url+'podelivery';
    self.correctiveActionTab = self.scope.$('a#correctiveActionTab');
    self.correctiveActionUrl = self.url+'pmrcorrectiveaction';
    self.nonconformanceTab = self.scope.$('a#nonconformanceTab');
    self.nonconformanceUrl = self.url+'pmrnonconformance';
    self.qualitativeTab = self.scope.$('a#qualitativeTab');
    self.qualitativeUrl = self.url+'qualitative';
    self.oneMonthTab = self.scope.$('a#oneMonthTab');
    self.oneMonthUrl = self.url+'onemonth';
    self.threeMonthTab = self.scope.$('a#threeMonthTab');
    self.threeMonthUrl = self.url+'threemonth';
    self.sixMonthTab = self.scope.$('a#sixMonthTab');
    self.sixMonthUrl = self.url+'sixmonth';
    self.twelveMonthTab = self.scope.$('a#twelveMonthTab');
    self.twelveMonthUrl = self.url+'twelvemonth';

    //This method needs to be fixed to account for the multiple selection options:
    self.enterSupplier = function(byRadioString,supplierId) {
        //TODO: Rewrite below as ternary operators
        if(byRadioString == 'bySupplierRadio') {
            self.bySupplierRadio.click();
            self.supplierBySupplierField.click().clear().sendKeys(supplierId);
        } else if (byRadioString == 'byPartNumberRadio') {
            self.byPartNumberRadio.click();
            self.supplierByPartNumberField.click().clear().sendKeys(supplierId);
        } else if (byRadioString == 'byCommodityCodeRadio') {
            self.byCommodityCodeRadio.click();
            self.supplierByCommodityCodeField.click().clear().sendKeys(supplierId);
        } else {
            console.log('Must pass a one of the following strings to enterSupplier: \'bySupplierRadio\', \'byPartNumberRadio\', \'byCommodityCodeRadio\'');
        }
    };

    self.enterPartNumber = function(partNumber) {
        self.partNumberField.click().clear().sendKeys(partNumber);
    };

    self.enterCommodityCode = function(commodityCode) {
        self.commodityCodeField.click().clear().sendKeys(commodityCode);
    };

    self.enterMonth = function(month) {
        self.monthField.click().clear().sendKeys(month);
    };

    self.enterYear = function(year) {
        self.yearField.click().clear().sendKeys(year);
    };

    self.enterDistributionGroup = function(distributionGroup) {
        self.distributionGroupField.click().clear().sendKeys(distributionGroup);
    };

    self.calculate = function() {
        browser.wait(self.calculateButton.isDisplayed(), 10000).then(function() {
            self.calculateButton.click();
        });
    };

    self.enterData = function(input) {
        self.enterSupplier(input.processBy,input.supplierId);
        if(input.partNumber) { self.enterPartNumber(input.partNumber); }
        else if(input.commodityCode) { self.enterCommodityCode(input.commodityCode); }
        if(input.distributionGroup) { self.enterDistributionGroup(input.distributionGroup); }
        if(input.month) { self.enterMonth(input.month); }
        if(input.year) { self.enterYear(input.year); }
    };
};
module.exports = new ProcessMonthlyResults();
var processMonthlyResults = requirePO('ProcessMonthlyResults');

var Qualitative = function () {
    var self = this;
    self.parent = processMonthlyResults;
    self.name = self.parent.name + ".Qualitative";
    self.link = self.parent.qualitativeTab;
    self.url = self.parent.qualitativeUrl;
    self.scope = self.parent.scope.$('qualitative');
    
    //This SHOULD select a div that contains a label element with the given inner text in the label, since that's all that differentiates the two rows on this screen. Got from:
    // self.administrationMenu = self.scope.$('ul.nav').$('ul.dropdown-menu-default').element(by.xpath('//li[contains(@class, "dropdown-submenu") and contains(.//a, "Administration")]'));
    self.effectiveRow = self.scope.element(by.xpath('//div[contains(@ng-repeat, "rec in vm.domain.supplierQualitativeRecords") and contains(.//label, "EFFECTIVE")]'));
    self.stockImpactRow = self.scope.element(by.xpath('//div[contains(@ng-repeat, "rec in vm.domain.supplierQualitativeRecords") and contains(.//label, "STCK IMPCT")]'));
    self.effectiveRowLabel = self.scope.element(by.xpath('//label[contains(@class, "ng-binding") and contains(text(), "EFFECTIVE")]'));
    self.stockImpactRowLabel = self.scope.element(by.xpath('//label[contains(@class, "ng-binding") and contains(text(), "STCK IMPCT")]'));
    self.effectiveWeightField = self.effectiveRow.$('input[ng-model="rec.qicWeight"]'); //ID = "rrWeight"
    self.effectiveRankField = self.effectiveRow.$('input[ng-model="rec.qicRank"]'); //ID = "rrRank"
    self.effectiveScoreField = self.effectiveRow.$('input[ng-model="rec.qicScore"]'); //ID = "rrScore"
    self.stockImpactWeightField = self.stockImpactRow.$('input[ng-model="rec.qicWeight"]'); //ID = "rrWeight"
    self.stockImpactRankField = self.stockImpactRow.$('input[ng-model="rec.qicRank"]'); //ID = "rrRank"
    self.stockImpactScoreField = self.stockImpactRow.$('input[ng-model="rec.qicScore"]'); //ID = "rrScore"
    self.qualitativeRatingField = self.scope.$('input[ng-model="vm.domain.qualitativeRate.totalScore"]');
};
module.exports = new Qualitative();
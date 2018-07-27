//This is a set of tests just to validate that all elements of all page objects have been mapped correctly by me.
var c = requireHelper('CommonTools');
var loginPage = requirePO('LoginPage');
var topMenu = requirePO('TopMenu');
var sideMenu = requirePO('SideMenu');
var supplierCategory = requirePO('SupplierCategory');
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var qualitative = requirePO('ProcessMonthlyResults/Qualitative');
var TipGrid = requirePO('TipGrid');
var using = require('jasmine-data-provider');
var since = require('jasmine2-custom-message');


describe('Process Monthly Results Page Mappings', function() {

	
	beforeEach(function() {
		browser.waitForAngularEnabled(false);
		loginPage.fullLogin();
		browser.wait(expect(topMenu.scope.isPresent()).toBe(true), 10000).then(function() {
			sideMenu.processMonthlyResultsLink.click();
		});
	});

	it('mapped Qualitative sub tab correctly', function() {
		processMonthlyResults.enterSupplier('byCommodityCodeRadio','1013');
		processMonthlyResults.enterCommodityCode('PRODUCTN.FINGOOD');
		processMonthlyResults.enterMonth('4');
		processMonthlyResults.enterYear('2018');
		processMonthlyResults.calculateButton.click();
		
		processMonthlyResults.qualitativeTab.click();
		since('Unable to locate qualitative scope element').expect(qualitative.scope.isPresent()).toBe(true);
		since('Unable to locate effectiveRow element').expect(qualitative.effectiveRow.isPresent()).toBe(true);
		since('Unable to locate stockImpactRow element').expect(qualitative.stockImpactRow.isPresent()).toBe(true);
		since('Unable to locate effectiveWeightField element').expect(qualitative.effectiveWeightField.isPresent()).toBe(true);
		since('Unable to locate effectiveRankField element').expect(qualitative.effectiveRankField.isPresent()).toBe(true);
		since('Unable to locate effectiveScoreField element').expect(qualitative.effectiveScoreField.isPresent()).toBe(true);
		since('Unable to locate stockImpactWeightField element').expect(qualitative.stockImpactWeightField.isPresent()).toBe(true);
		since('Unable to locate stockImpactRankField element').expect(qualitative.stockImpactRankField.isPresent()).toBe(true);
		since('Unable to locate stockImpactScoreField element').expect(qualitative.stockImpactScoreField.isPresent()).toBe(true);
		since('Unable to locate qualitativeRatingField element').expect(qualitative.qualitativeRatingField.isPresent()).toBe(true);
		qualitative.effectiveRowLabel.getText().then(function(text) { console.log('effectiveRowLabel: ', text); });
		qualitative.stockImpactRowLabel.getText().then(function(text) { console.log('stockImpactRowLabel: ', text); });
		qualitative.effectiveWeightField.getAttribute('value').then(function(text) { console.log('effectiveWeightField: ', text); });
		qualitative.effectiveRankField.getAttribute('value').then(function(text) { console.log('effectiveRankField: ', text); });
		qualitative.effectiveScoreField.getAttribute('value').then(function(text) { console.log('effectiveScoreField: ', text); });
		qualitative.stockImpactWeightField.getAttribute('value').then(function(text) { console.log('stockImpactWeightField: ', text); });
		qualitative.stockImpactRankField.getAttribute('value').then(function(text) { console.log('stockImpactRankField: ', text); });
		qualitative.stockImpactScoreField.getAttribute('value').then(function(text) { console.log('stockImpactScoreField: ', text); });
		qualitative.qualitativeRatingField.getAttribute('value').then(function(text) { console.log('qualitativeRatingField: ', text); });
		
		
	});

});
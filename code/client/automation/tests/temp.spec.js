//temp.js
var c = require('../tools/CommonTools.js');
var loginPage = require('../page-objects/LoginPage.js');
var topMenu = require('../page-objects/TopMenu.js');
var sideMenu = require('../page-objects/SideMenu.js');
var supplierCategory = require('../page-objects/SupplierCategory.js');
var receiving = require('../page-objects/SupplierCategory/Receiving.js');
var comments = require('../page-objects/SupplierCategory/Comments.js');
var list = require('../page-objects/SupplierCategory/List.js');
var po = require('../page-objects/SupplierCategory/PO.js');
var processMonthlyResults = require('../page-objects/ProcessMonthlyResults.js');
var receivingDelivery = require('../page-objects/ProcessMonthlyResults/ReceivingDelivery.js');
var poDelivery = require('../page-objects/ProcessMonthlyResults/PODelivery.js');
var receivingQuality = require('../page-objects/ProcessMonthlyResults/ReceivingQuality.js');
var qualitative = require('../page-objects/ProcessMonthlyResults/Qualitative.js');
var tipGrid = require('../page-objects/TipGrid.js');
var using = require('jasmine-data-provider');
var since = require('jasmine2-custom-message');
var data = require('../data/databases/ora12cr2-dt/test_710/pmr001.module.js');
var supplierMaster = require('../page-objects/SupplierMaster.js');
var smQuery = require('../page-objects/SupplierMaster/Query.js');
var smGeneral = require('../page-objects/SupplierMaster/General.js');


describe('Temp Test', function() {

	
	beforeEach(function() {
		browser.waitForAngularEnabled(false);
		loginPage.fullLogin();
		browser.wait(expect(topMenu.scope.isPresent()).toBe(true), 10000).then(function() {
			topMenu.select('supplierCategoryLink');
			// supplierCategory.goTo();
			// processMonthlyResults.goTo();
			// browser.sleep(3000);
			// sideMenu.supplierMasterLink.click();
			// supplierMaster.goTo();
		});
	});

	
	it('can get grid element', function() {

		supplierCategory.blendedTab.click();
		// receiving.rateMethodDropDown.element(by.xpath('option[contains(text(),"Scale")]')).click();
		// expect(receiving.rateMethodDropDown.element(by.css('option:checked')).getText()).toEqual('Scale');
		// receiving.rateMethodDropDown.element(by.xpath('option[contains(text(),"Window")]')).click();
		// expect(receiving.rateMethodDropDown.element(by.css('option:checked')).getText()).toEqual('Window');

		// receiving.changeRateMethod('Scale');
		// receiving.rateMethodDropDown.element(by.css('option:checked')).getText().then(function(text) {
		// 	console.log('text: ', text);
		// });
	});

});
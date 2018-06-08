//temp.js
// var c = require('../../page-objects/CommonTools.js');
var loginPage = require('../../page-objects/LoginPage.js');
var tm = require('../../page-objects/TopMenu.js');
var sm = require('../../page-objects/SideMenu.js');
var supplierCategory = require('../../page-objects/SupplierCategory.js');
var processMonthlyResults = require('../../page-objects/ProcessMonthlyResults.js');
var tipGrid = require('../../page-objects/TipGrid.js');
var d = require('../../data/expected/ProcessMonthlyResultsData.js');
var using = require('jasmine-data-provider');
var since = require('jasmine2-custom-message');


describe('Temp Test', function() {
    var EC = protractor.ExpectedConditions;
	var searchData = [
		{"SR Category":"DEFAULT"},
		{"Description":"mwi test sr catergory"}
	];
	
	// beforeEach(function() {
	// 	browser.waitForAngularEnabled(false);
	// 	loginPage.fullLogin();
	// 	browser.wait(expect(tm.topMenu.isPresent()).toBe(true), 10000).then(function() {
	// 		processMonthlyResults.goTo();
	// 	});
	// });

	it('can give a customized error or success message on expect statements', function() {
		since('custom error').expect(1).toEqual(2);
	});

	// using(d, function(data, description) {
	// 	it('can use parameterized data', function() {
	// 		browser.wait(expect(processMonthlyResults.pmr.isPresent()).toBeTruthy(), 5000).then(function(){
	// 			expect(browser.getTitle()).toEqual(processMonthlyResults.title);
	// 		});

	// 		var processByRadio = eval('processMonthlyResults.' + data.input.processBy);
	// 		processByRadio.click();
	// 		expect(processByRadio.getAttribute('checked')).toBeTruthy();
	// 		processMonthlyResults.enterSupplierId(data.input.supplierId);
	// 		browser.sleep(500);
	// 		expect(processMonthlyResults.supplierIdField.getAttribute('value')).toEqual(data.input.supplierId);
	// 		processMonthlyResults.monthField.click().clear().sendKeys(data.input.month);
	// 		expect(processMonthlyResults.fromDateField.getAttribute('value')).toEqual(data.expected.dates.fromDate);
	// 		processMonthlyResults.yearField.click().clear().sendKeys(data.input.year);
	// 		expect(processMonthlyResults.toDateField.getAttribute('value')).toEqual(data.expected.dates.toDate);

	// 		browser.wait(expect(processMonthlyResults.supplierNameField.getAttribute('value')).toEqual(data.expected.supplierName), 5000).then(function() {
	// 			processMonthlyResults.calculate();
	// 		});

	// 		browser.wait(expect(c.loadingMessage.isPresent()).toBeTruthy(), 30000).then(function() {
	// 			browser.wait(expect(c.loadingMessage.isPresent()).toBe(false), 30000).then(function() {
	// 				for(x in data.expected.pmrData) {
	// 					var str = 'processMonthlyResults.' + x.toString();
	// 					expect(eval(str).getAttribute('value')).toEqual(data.expected.pmrData[x]);
	// 				}
	// 				var dateTypeRadio = eval('processMonthlyResults.' + data.expected.dates.dateType);
	// 				var dateRangeRadio = eval('processMonthlyResults.' + data.expected.dates.dateRange);
	// 				expect(dateTypeRadio.getAttribute('checked')).toBeTruthy();
	// 				expect(dateRangeRadio.getAttribute('checked')).toBeTruthy();

	// 				tipGrid.validateTable("vm.gridContainer",data.expected.pmrTable);
	// 			});
	// 		});
	// 		// supplierCategory.receivingTab.click();
	// 		// supplierCategory.listTab.click();
	// 		// tipGrid.clickCell(scope,searchData[0]);

	// 		// supplierCategory.allowableDaysEarlyField.click().clear().sendKeys('948');
	// 		// supplierCategory.allowableDaysLateField.click().clear().sendKeys('32');
	// 		// supplierCategory.dateMrpNeededCheckbox.click();
	// 		// supplierCategory.dateOriginallyPromisedCheckbox.click();
	// 		// supplierCategory.dateScheduledCheckbox.click();

	// 		// supplierCategory.treatBlankDatesRadio.click();
	// 		// supplierCategory.ignoreBlankDatesRadio.click();


	// 		// supplierCategory.commentsTab.click();
	// 		// supplierCategory.saveButton.click();
			
	// 		// tipGrid.findInTable(scope,searchData).forEach(function(elem) {
	// 		// 	elem.getText().then(function(text) {
	// 		// 		console.log("tempjs output: ",text);
	// 		// 	});
	// 		// });
	// 		//var testJson = tipGrid.buildJson(scope);
	// 		//console.log("testJson = ",JSON.stringify(testJson));
	// 		//tm.select('supplierCategoryLink');
	// 		//tm.select('aboutLink');
	// 		tm.logOut();
	// 	});
	// });
});
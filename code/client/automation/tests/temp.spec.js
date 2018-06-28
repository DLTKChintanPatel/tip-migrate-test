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


describe('Temp Test', function() {

	
	beforeEach(function() {
		browser.waitForAngularEnabled(false);
		loginPage.fullLogin();
		browser.wait(expect(topMenu.scope.isPresent()).toBe(true), 10000).then(function() {
			// topMenu.select('supplierCategoryLink');
			supplierCategory.goTo();
			// processMonthlyResults.goTo();
		});
	});


	// it('can map a table to a json object', function() {
	// 	var testGrid;
	// 	processMonthlyResults.enterSupplier('bySupplierRadio','1013');
	// 	processMonthlyResults.enterMonth('5');
	// 	processMonthlyResults.enterYear('2018');
	// 	processMonthlyResults.calculateButton.click();
	// 	processMonthlyResults.receivingDeliveryTab.click().then(function() {
		
	// 		testGrid = tipGrid.getGrid(receivingDelivery.receivingDeliveryGrid);
	// 		console.log('testGrid: ', testGrid[0]);
	// 		expect(tipGrid.getGrid(receivingDelivery.receivingDeliveryGrid)).toEqual('fail');
	// 	});


		//Below table mapping works!

		// var tg = receivingQuality.receivingQualityGrid;
        // var headers = tg.$('tr.dx-header-row').$$('td');
        // var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
		// var actualHeaders = [];

        // headers.each(function(header) {
        //     // c.scrollTo(header);
        //     header.getAttribute('innerText').then(function(text) {
        //         actualHeaders.push(text);
        //         // console.log('Added header: "'+ text + '"');
        //     });
        // }).then(function() {
		// 	var items = rows.map(function (tr) {
		// 		var row = {};
		// 		actualHeaders.forEach(function(header, headerIndex) {
		// 			//headerIndex must be increased by 1 here because xpath node indexes start at 1, not 0
		// 			//using getAttribute('innerText') instead of getText() because the latter can't grab text for elements that are off screen (some tables are big)
		// 			row[header] = tr.element(by.xpath('td[' + (headerIndex+1) + ']')).getAttribute('innerText');
		// 			console.log("Added: " + row[header]);
		// 		});
		// 		return row;
		// 	});
		// 	return items;
		// }).then(function(items) {
		// 	items.forEach(function(item, index) {
		// 		console.log("Items row #" + index + ": " + JSON.stringify(item));
		// 		// if(parseInt(item["Days Late"]) > 0) {
		// 		// 	console.log('Row #' + index + ' was late by ' + item["Days Late"] + ' days.');
		// 		// }
		// 	});
		// 	since('Receiving Quality grid: #{message}').expect(items).toEqual(data.expected.processMonthlyResults.tabs.receivingQuality.grids.receivingQualityGrid);
		// });


	// });

	//Still not working at all:
	it('can click on and select supplier category', function() {


		var oldAllowableDaysEarly = 'not set';
		var newAllowableDaysEarly = 'not set';

		topMenu.select('supplierCategoryLink');
		list.selectSupplierCategory('DEFAULT');

		supplierCategory.poTab.click();
        po.allowableDaysEarlyField.getAttribute('value').then(function(text) {
			oldAllowableDaysEarly = text.toString();
			console.log('oldAllowableDaysEarly: ', oldAllowableDaysEarly);
			console.log('text: ', text);
            if(text == '3') {
				newAllowableDaysEarly = '5';
				console.log('newAllowableDaysEarly: ', newAllowableDaysEarly);
                po.allowableDaysEarlyField.click().clear().sendKeys('5');
            } else {
				newAllowableDaysEarly = '3';
				console.log('newAllowableDaysEarly: ', newAllowableDaysEarly);
                po.allowableDaysEarlyField.click().clear().sendKeys('3');
            }
        });
        supplierCategory.commentsTab.click();
		comments.saveButton.click();
		

		processMonthlyResults.goTo();
		processMonthlyResults.enterSupplier(data.input.processBy,data.input.supplierId);
		if(data.input.partNumber) { processMonthlyResults.enterPartNumber(data.input.partNumber); }
		else if(data.input.commodityCode) { processMonthlyResults.enterCommodityCode(data.input.commodityCode); }
		processMonthlyResults.enterMonth(data.input.month);
		processMonthlyResults.enterYear(data.input.year);
		processMonthlyResults.calculateButton.click().then(function() {
			browser.sleep(5000);
		});
		processMonthlyResults.poDeliveryTab.click();
        expect(poDelivery.allowableDaysEarlyField.getAttribute('value')).not.toEqual(oldAllowableDaysEarly);
        expect(poDelivery.allowableDaysEarlyField.getAttribute('value')).toEqual(newAllowableDaysEarly);
		// supplierCategory.receivingTab.click();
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
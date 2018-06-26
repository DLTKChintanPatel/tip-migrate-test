//temp.js
var c = require('../tools/CommonTools.js');
var loginPage = require('../page-objects/LoginPage.js');
var topMenu = require('../page-objects/TopMenu.js');
var sideMenu = require('../page-objects/SideMenu.js');
var supplierCategory = require('../page-objects/SupplierCategory.js');
var processMonthlyResults = require('../page-objects/ProcessMonthlyResults.js');
var receivingDelivery = require('../page-objects/ProcessMonthlyResults/ReceivingDelivery.js');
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
			processMonthlyResults.goTo();
		});
	});


	it('can map a table to a json object', function() {
		var testGrid;
		processMonthlyResults.enterSupplier('bySupplierRadio','1013');
		processMonthlyResults.enterMonth('5');
		processMonthlyResults.enterYear('2018');
		processMonthlyResults.calculateButton.click();
		processMonthlyResults.receivingDeliveryTab.click().then(function() {
		
			testGrid = tipGrid.getGrid(receivingDelivery.receivingDeliveryGrid);
			console.log('testGrid: ', testGrid[0]);
			expect(tipGrid.getGrid(receivingDelivery.receivingDeliveryGrid)).toEqual('fail');
		});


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


	});

	//Still not working at all:
	// it('can click on and select supplier category', function() {
	// 	var cat = element(by.xpath('//td[contains(text(), "DEFAULT")]'));
	// 	cat.click();
	// 	cat.click();
	// 	supplierCategory.generalTab.click();
	// 	browser.sleep(5000);
	// });

});
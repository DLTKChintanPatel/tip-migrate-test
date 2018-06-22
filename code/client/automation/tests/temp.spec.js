//temp.js
var c = require('../tools/CommonTools.js');
var loginPage = require('../page-objects/LoginPage.js');
var topMenu = require('../page-objects/TopMenu.js');
var sideMenu = require('../page-objects/SideMenu.js');
var supplierCategory = require('../page-objects/SupplierCategory.js');
var processMonthlyResults = require('../page-objects/ProcessMonthlyResults.js');
var receivingDelivery = require('../page-objects/ProcessMonthlyResults/ReceivingDelivery.js');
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
		processMonthlyResults.enterSupplier('bySupplierRadio','1013');
		processMonthlyResults.enterMonth('4');
		processMonthlyResults.enterYear('2018');
		processMonthlyResults.calculateButton.click();


		//Below table mapping works!

		var tg = receivingDelivery.receivingDeliveryGrid;
        var headers = tg.$('tr.dx-header-row').$$('td');
        var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
		var actualHeaders = [];

        headers.each(function(header) {
            // c.scrollTo(header);
            header.getAttribute('innerText').then(function(text) {
                actualHeaders.push(text);
                // console.log('Added header: "'+ text + '"');
            });
        }).then(function() {
			var items = rows.map(function (tr) {
				return {
					"Supplier": tr.element(by.xpath('td[' + (actualHeaders.indexOf("Supplier")+1) + ']')).getAttribute('innerText'),
					"Site Code": tr.element(by.xpath('td[' + (actualHeaders.indexOf("Site Code")+1) + ']')).getAttribute('innerText'),
					"Receiver Number": tr.element(by.xpath('td[' + (actualHeaders.indexOf("Receiver Number")+1) + ']')).getAttribute('innerText'),
					"Part Number": tr.element(by.xpath('td[' + (actualHeaders.indexOf("Part Number")+1) + ']')).getAttribute('innerText'),
					"PO Number": tr.element(by.xpath('td[' + (actualHeaders.indexOf("PO Number")+1) + ']')).getAttribute('innerText'),
					"PO Line Number": tr.element(by.xpath('td[' + (actualHeaders.indexOf("PO Line Number")+1) + ']')).getAttribute('innerText'),
					"Status": tr.element(by.xpath('td[' + (actualHeaders.indexOf("Status")+1) + ']')).getAttribute('innerText'),
					"Date Received": tr.element(by.xpath('td[' + (actualHeaders.indexOf("Date Received")+1) + ']')).getAttribute('innerText'),
					"Date MRP Needed": tr.element(by.xpath('td[' + (actualHeaders.indexOf("Date MRP Needed")+1) + ']')).getAttribute('innerText'),
					"Date Scheduled": tr.element(by.xpath('td[' + (actualHeaders.indexOf("Date Scheduled")+1) + ']')).getAttribute('innerText'),
					"Date Originally Promised": tr.element(by.xpath('td[' + (actualHeaders.indexOf("Date Originally Promised")+1) + ']')).getAttribute('innerText'),
					"Date Completed": tr.element(by.xpath('td[' + (actualHeaders.indexOf("Date Completed")+1) + ']')).getAttribute('innerText'),
					"Rating Factor": tr.element(by.xpath('td[' + (actualHeaders.indexOf("Rating Factor")+1) + ']')).getAttribute('innerText'),
					"Days Early": tr.element(by.xpath('td[' + (actualHeaders.indexOf("Days Early")+1) + ']')).getAttribute('innerText'),
					"Days Late": tr.element(by.xpath('td[' + (actualHeaders.indexOf("Days Late")+1) + ']')).getAttribute('innerText'),
					"Quantity Early": tr.element(by.xpath('td[' + (actualHeaders.indexOf("Quantity Early")+1) + ']')).getAttribute('innerText'),
					"Quantity Late": tr.element(by.xpath('td[' + (actualHeaders.indexOf("Quantity Late")+1) + ']')).getAttribute('innerText'),
					"Lot Quantity": tr.element(by.xpath('td[' + (actualHeaders.indexOf("Lot Quantity")+1) + ']')).getAttribute('innerText'),
					"Lots Early": tr.element(by.xpath('td[' + (actualHeaders.indexOf("Lots Early")+1) + ']')).getAttribute('innerText'),
					"Lots Late": tr.element(by.xpath('td[' + (actualHeaders.indexOf("Lots Late")+1) + ']')).getAttribute('innerText'),
					"Business Unit": tr.element(by.xpath('td[' + (actualHeaders.indexOf("Business Unit")+1) + ']')).getAttribute('innerText')
				};
			});
			return items;
		}).then(function(items) {
			console.log("Test");
			// console.log("Items row 0: " + JSON.stringify(items[0]));
			// expect(items).toEqual("fail test");
			items.forEach(function(item, index) {
				console.log("Items row #" + index + ": " + JSON.stringify(item));
				if(parseInt(item["Days Late"]) > 0) {
					console.log('Row #' + index + ' was late by ' + item["Days Late"] + ' days.');
				}
			});
			// since('Receiving Delivery grid: #{message}').expect(items).toEqual(data.expected.processMonthlyResults.tabs.receivingDelivery.grids[0].rows);
			// console.log(items[0]["Supplier"]);
		});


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
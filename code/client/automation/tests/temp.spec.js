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
			// topMenu.select('supplierCategoryLink');
			// supplierCategory.goTo();
			processMonthlyResults.goTo();
			// browser.sleep(3000);
			// sideMenu.supplierMasterLink.click();
			// supplierMaster.goTo();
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

	
	it('can get grid element', function() {
		processMonthlyResults.enterData(data.input);
		tipGrid.mapGrid(receivingDelivery.receivingDeliveryGrid).then(function(result) {
			console.log('Before clicking Calculate, receivingDeliveryGrid is ',result.length,' rows long.');
			console.log('receivingDeliveryGrid contents: ',result);
			expect(result).toEqual([]);
		});
		processMonthlyResults.calculateButton.click().then(function() {
			tipGrid.mapGrid(receivingDelivery.receivingDeliveryGrid,2,4).then(function(result) {
				console.log('Receiving delivery grid, rows 2-4: ', result);
			});

			tipGrid.mapColumns(receivingDelivery.receivingDeliveryGrid,["Lot Quantity","PO Number"]).then(function(result) {
				var lotSum = 0;
				var poSum = 0;
				for(var i=0; i<result.length; i++) {
					lotSum += parseInt(result[i]["Lot Quantity"]);
					poSum += parseInt(result[i]["PO Number"]);
				}
				var poAverage = (poSum / result.length).toFixed(2);
				console.log('poAverage: ', poAverage);
				console.log('lotSum: ', lotSum);

			});
			// processMonthlyResults.poDeliveryTab.click();
			// tipGrid.mapGrid(poDelivery.poDeliveryGrid,["Quantity Late","Quantity Early"]).then(function(result) {
			// 	var lateSum = 0;
			// 	var earlySum = 0;
			// 	// console.log('result: ', result);
			// 	for(var i=0; i<result.length; i++) {
			// 		lateSum += parseInt(result[i]["Quantity Late"]);
			// 		earlySum += parseInt(result[i]["Quantity Early"]);
			// 	}
			// 	console.log('Sum of Quantity Late column: ', lateSum);
			// 	console.log('Sum of Quantity Early column: ', earlySum);
			// 	poDelivery.latePiecesField.getAttribute('value').then(function(actual) {
			// 		since('Sum of Quantity Late column in PO Delivery Grid ('+lateSum+') does not match PO Late Pieces Field ('+actual+')').expect(parseInt(actual)).toEqual(lateSum);
			// 	});
			// 	poDelivery.earlyPiecesField.getAttribute('value').then(function(actual) {
			// 		since('Sum of Quantity Early column in PO Delivery Grid ('+earlySum+') does not match PO Early Pieces Field ('+actual+')').expect(parseInt(actual)).toEqual(earlySum);
			// 	});
			// });

			// tipGrid.mapGrid(poDelivery.poDeliveryGrid,-5,6587).then(function(result) {
			// 	console.log('First row of result: ', JSON.stringify(result[0]));
			// 	console.log('Last row of result: ',JSON.stringify(result[result.length-1]));
			// 	console.log('result contains ',result.length,' rows.');
			// 	var sum = 0;
			// 	for(var i=0; i<result.length; i++) {
			// 		// console.log(result[i]["Quantity Late"]);
			// 		sum += parseInt(result[i]["Quantity Late"]);
			// 	}
			// 	// result.foreach(function(row) {
			// 	// 	sum += parseInt(row["Quantity Late"]);
			// 	// });
			// 	console.log("Total of Quantity Late column: ",sum);
			// });
		});

		// var headers = tipGrid.mapHeaders(receivingDelivery.receivingDeliveryGrid);
		// var rows = receivingDelivery.receivingDeliveryGrid.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
		// tipGrid.mapRows(rows,headers).then(function(testRows) {
		// 	console.log('testRows: ', testRows);
		// 	tipGrid.findLastVisibleRow(receivingDelivery.receivingDeliveryGrid).then(function(lastRow) {
		// 		console.log('lastRow: ', lastRow);
		// 	});
		// });


		// processMonthlyResults.poDeliveryTab.click();
		// tipGrid.testMethod(poDelivery.poDeliveryGrid);
			// tipGrid.getGrid(smQuery.supplierMasterGrid).then(function(testGrid) {

			// 	console.log('typeof testgrid: ' + typeof testgrid);
			// 	console.log("testGrid isElementFinder? " + c.isElementFinder(testGrid));
			// });
			// testGrid.each(function(element,index) {
			// 	element.getText().then(function(text) {
			// 		console.log("Text: ",text);
			// 	});
			// });
			// console.log('testGrid: ', testGrid);
			// var str = '1013';
			// testGrid.element(by.xpath('//tr//td[contains(text(), "' + str + '")]')).click();
			// tipGrid.selectRow(smQuery.supplierMasterGrid,{"Supplier":"1013"});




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
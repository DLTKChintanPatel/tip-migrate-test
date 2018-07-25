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
var blendedRating = require('../page-objects/SupplierCategory/BlendedRating.js');
var processMonthlyResults = require('../page-objects/ProcessMonthlyResults.js');
var receivingDelivery = require('../page-objects/ProcessMonthlyResults/ReceivingDelivery.js');
var poDelivery = require('../page-objects/ProcessMonthlyResults/PODelivery.js');
var receivingQuality = require('../page-objects/ProcessMonthlyResults/ReceivingQuality.js');
var qualitative = require('../page-objects/ProcessMonthlyResults/Qualitative.js');
var using = require('jasmine-data-provider');
var since = require('jasmine2-custom-message');
var data = require('../data/databases/ora12cr2-dt/test_710/pmr001.module.js');
var supplierMaster = require('../page-objects/SupplierMaster.js');
var smQuery = require('../page-objects/SupplierMaster/Query.js');
var smGeneral = require('../page-objects/SupplierMaster/General.js');
var em = require('../page-objects/Modals/ErrorModal.js');
var general = require('../page-objects/SupplierCategory/General.js');
var oneMonth = require('../page-objects/ProcessMonthlyResults/OneMonth.js');
var threeMonth = require('../page-objects/ProcessMonthlyResults/ThreeMonth.js');
var sixMonth = require('../page-objects/ProcessMonthlyResults/SixMonth.js');
var twelveMonth = require('../page-objects/ProcessMonthlyResults/TwelveMonth.js');
var sql = require('../tools/SQLTools.js');
var TipGrid = require('../page-objects/TipGrid.js');

// Load Chance
var Chance = require('chance');

describe('Temp Test', function () {
    // Instantiate Chance so it can be used
    var chance = new Chance();
    var self = this;


    beforeEach(function () {
        //get data before trying test:
        // var query = 'select supplier,part_number,date_rec from ri_record where business_unit = \'ORA\' and part_number is not null and date_rec is not null and supplier is not null order by date_rec';
        // // var query = 'select * from ri_record where qty_destroyed > 0';
        // sql.query(query).then(function (result) {
        //     self.data = result;
        //     console.log('Size of returned results: ' + result.length);
        //     var num = chance.integer({min:0,max:result.length-1});
        //     console.log('num: ', num);
        //     self.input = {
        //         processBy: 'byPartNumberRadio',
        //         supplierId: result[num]['SUPPLIER'],
        //         partNumber: result[num]['PART_NUMBER'],
        //         month: ((result[num]['DATE_REC'].getMonth()) + 1),
        //         year: (result[num]['DATE_REC'].getFullYear())
        //     };
        // });
        // console.log('data: ', data[0]);

        //proceed with test:
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
        // browser.wait(expect(topMenu.scope.isPresent()).toBe(true), 10000).then(function () {

            // 	// topMenu.select('supplierCategoryLink');
            // 	supplierCategory.goTo();
            // 	// sideMenu.processMonthlyResultsLink.click();
            // 	// browser.sleep(3000);
            // 	// sideMenu.supplierMasterLink.click();
            // 	// supplierMaster.goTo();
        // });
    });

    // it('can dynamically pull input data', function () {
    //     console.log('Size of data: ' + self.data.length);
	// 	console.log('Input: ' + JSON.stringify(self.input));
	// 	processMonthlyResults.goTo();
    //     // sideMenu.processMonthlyResultsLink.click();
    //     processMonthlyResults.enterData(self.input);
	// 	processMonthlyResults.calculateButton.click();
	// 	receivingDelivery.riDeliveryRatingField.getAttribute('value').then(function (text) {
	// 		console.log('riDeliveryRating: ', text);
	// 	});
	// 	tipGrid.mapGrid(receivingDelivery.receivingDeliveryGrid,1,20).then(function(grid) {
    //         if(grid.length>0) {
    //             var row = chance.integer({min:0,max:grid.length-1});
    //             console.log('row: ', row);
    //             console.log(grid[row]);
    //         }
	// 	});
	// });

    it('can add a row to a table', function() {
        topMenu.select('supplierCategoryLink');
        browser.wait(supplierCategory.scope.isPresent(), 5000);
        list.selectSupplierCategory('AUTOTESTING002');
        var srCategoryList = new TipGrid(list.listGrid);
        srCategoryList.selectRow({'SR Category':'AUTOTESTING002'});
        supplierCategory.receivingTab.click();

        var scaleGrid = new TipGrid(receiving.scaleFactorGrid);

        scaleGrid.addRows([
            {'Days (Early/Late)':chance.integer({min: 0}).toString(),'Scale Factor':chance.floating({min: 0, fixed: 2}).toString()},
            {'Days (Early/Late)':chance.integer({min: 0}).toString(),'Scale Factor':chance.floating({min: 0, fixed: 2}).toString()},
            {'Days (Early/Late)':chance.integer({min: 0}).toString(),'Scale Factor':chance.floating({min: 0, fixed: 2}).toString()},
            {'Days (Early/Late)':chance.integer({min: 0}).toString(),'Scale Factor':chance.floating({min: 0, fixed: 2}).toString()}
        ],true);
        // scaleGrid.addRow(['2','1.8'],true);
        // scaleGrid.addRow(['10','6.341'],true);

        scaleGrid.mapGrid().then(function(grid) {
            console.log(grid);
        });

        var sum = 0.0;
        scaleGrid.mapColumns(["Scale Factor"]).then(function(columns) {
            columns.forEach(function(column, index) {
                console.log('column '+ index +': ', column["Scale Factor"]);
                sum += parseFloat(column["Scale Factor"]);
            });
        }).then(function() {
            console.log(sum);
        });


        // tipGrid.addRow(receiving.scaleFactorGrid, ['5','3']);
        // tipGrid.mapGrid(receiving.scaleFactorGrid).then(function(grid) {
        //     console.log(grid);
        // });

       	// supplierCategory.commentsTab.click();
    	// comments.saveButton.click();
    });


    // it('can get grid element', function() {

    // var warningMessage = 'Blending Rating Delivery settings total should be 100';
    // var warningModal = $('div#warningMess');
    // var modalOkButton = $('button[ng-click="vm.processError()"]');
    //after clicking OK on modal, it takes user back to Blended Rating tab.

    // topMenu.select('supplierCategoryLink');
    // browser.wait(supplierCategory.scope.isPresent(), 5000);
    // list.selectSupplierCategory(data.expected.supplier.category);
    // supplierCategory.blendedRatingTab.click();

    // var supplierCategoryValues = {
    // 	'deliveryReceivingWeightField': '',
    // 	'deliveryPoLineWeightField': '',
    // 	'qualityQualitativeWeightField': '',
    // 	'qualityRiQualityRatingWeightField': '',
    // 	'qualityFinalNcRatingWeightField': '',
    // 	'qualityFinalCaRatingWeightField': '',
    // 	'overallReceivingWeightField': '',
    // 	'overallPoLineWeightField': '',
    // 	'overallQualitativeWeightField': '',
    // 	'overallRiQualityRatingWeightField': '',
    // 	'overallFinalNcRatingWeightField': '',
    // 	'overallFinalCaRatingWeightField': ''
    // };

    // var processMonthlyResultsFields = [
    // 	'riDeliveryRatingDeliverySettingsField',
    // 	'poDeliveryDeliverySettingsField',
    // 	'qualitativeAnalysisRatingQualitySettingsField',
    // 	'riQualityRatingQualitySettingsField',
    // 	'finalNcRatingQualitySettingsField',
    // 	'finalCaRatingQualitySettingsField',
    // 	'riDeliveryRatingOverallSettingsField',
    // 	'poDeliveryOverallSettingsField',
    // 	'qualitativeAnalysisRatingOverallSettingsField',
    // 	'riQualityRatingOverallSettingsField',
    // 	'finalNcRatingOverallSettingsField',
    // 	'finalCaRatingOverallSettingsField'
    // ];

    // var tabStrs = ['oneMonth','threeMonth','sixMonth','twelveMonth'];

    // Object.keys(supplierCategoryValues).forEach(function(field) {
    // 	var fieldStr = 'blendedRating.' + field;
    // 	var elem = eval(fieldStr);
    // 	elem.getAttribute('value').then(function(originalValue) {  
    // 		supplierCategoryValues[field] = originalValue;
    // 	});
    // });

    // sideMenu.processMonthlyResultsLink.click();
    // processMonthlyResults.enterData(data.input);
    // processMonthlyResults.calculateButton.click().then(function() {
    // 	tabStrs.forEach(function(tabStr) {
    // 		var tabLink = eval('processMonthlyResults.' + tabStr + 'Tab');
    // 		tabLink.click();    
    // 		processMonthlyResultsFields.forEach(function(field, fieldIndex) {
    // 			var fieldStr = tabStr + '.' + field;
    // 			var elem = eval(fieldStr);
    // 			elem.getAttribute('value').then(function(originalValue) {
    // 				expect(supplierCategoryValues[fieldIndex]).toBe(originalValue);
    // 			});
    // 		});
    // 	});
    // });



    // var fieldsToSum = ['deliveryReceivingWeightField','deliveryPoLineWeightField'];
    // // var qualityFieldsToSum = ['qualityQualitativeWeightField','qualityRiQualityRatingWeightField','qualityFinalNcRatingWeightField','qualityFinalCaRatingWeightField','qualityDpmoRatingWeightField'];
    // // var overallFieldsToSum = ['overallReceivingWeightField','overallPoLineWeightField','overallQualitativeWeightField','overallRiQualityRatingWeightField','overallFinalNcRatingWeightField','overallFinalCaRatingWeightField','overallDpmoRatingWeightField'];
    // var expectedSum = 100;

    // var sections = ['delivery','quality','overall'];
    // var tabStr = 'blendedRating.'

    // // sections.forEach(function(section) {
    // 	var sectionSum = 0;
    // // 	var sectionStr = section + 'FieldsToSum';
    // // 	var fieldsToSum = eval(sectionStr);
    // 	var totalStr = tabStr + section + 'TotalWeightField';
    // 	var totalField = eval(totalStr);
    // 	since(totalStr + ': #{message}').expect(totalField.getAttribute('value')).toBe(expectedSum.toString());
    // 	fieldsToSum.forEach(function(field, fieldIndex) {
    // 		var fieldStr = tabStr + field;
    // 		var elem = eval(fieldStr);
    // 		elem.getAttribute('value').then(function(value) {  
    // 			sectionSum += parseInt(value);
    // 		}).then(function() {
    // 			if(fieldIndex == (fieldsToSum.length-1)) {
    //                 since('Sum of ' + section + ' fields: #{message}').expect(sectionSum).toBe(expectedSum);
    //                 since('Sum of ' + section + ' was greater than ' + expectedSum).expect(sectionSum > expectedSum).toBe(false);
    // 			}
    // 		});
    // 	});
    // // });

    // sideMenu.processMonthlyResultsLink.click();

    // var saveChangesModal = $('div#SrCatUpdateWarningMess');
    // var saveChangesBody = saveChangesModal.$('div.modal-body');
    // var saveChangesModalYesButton = saveChangesModal.$('button[ng-click="vm.validateAndSaveSrCategory(event)"]');
    // var saveChangesModalNoButton = saveChangesModal.$('button[ng-click="vm.donotUpdateSrCat(event)"]');
    // var warningMessage = 'Supplier category is modified. Do you want to save?';

    // browser.wait(saveChangesModal.isPresent(), 5000).then(function() {
    // // expect(saveChangesModal.isPresent()).toBe(true).then(function() {
    // 	saveChangesBody.getAttribute('innerText').then(function(actualWarning) {
    // 		expect(actualWarning.trim()).toBe(warningMessage);
    // 		saveChangesModalNoButton.click().then(function() {
    // 			expect(processMonthlyResults.scope.isPresent()).toBe(true);
    // 		});
    // 	})
    // });


    // po.allowableDaysEarlyField.getAttribute('value').then(function(text) {
    // 	oldAllowableDaysEarly = text;
    // 	// console.log('Set oldAllowableDaysEarly to: ', oldAllowableDaysEarly);
    // 	// console.log('Value pulled from po.allowableDaysEarlyField: ', text);
    // 	// console.log('Type of po.allowableDaysEarlyField: ' + typeof text);
    // 	//The below values are mostly arbitrary; Allowable days early is commonly set to 3, so I am avoiding that number to ensure it actually changes the value.
    //     if(parseInt(oldAllowableDaysEarly) > 10 || parseInt(oldAllowableDaysEarly) < 4) {
    // 		newAllowableDaysEarly = '4';
    // 		// console.log('Set newAllowableDaysEarly to: ', newAllowableDaysEarly);
    //         po.allowableDaysEarlyField.click().clear().sendKeys(newAllowableDaysEarly);
    //     } else {
    // 		newAllowableDaysEarly = (parseInt(oldAllowableDaysEarly) + 1).toString();
    // 		// console.log('Set newAllowableDaysEarly to: ', newAllowableDaysEarly);
    //         po.allowableDaysEarlyField.click().clear().sendKeys(newAllowableDaysEarly);
    //     }
    // }).then(function() {
    // 	supplierCategory.commentsTab.click();
    // 	comments.saveButton.click();
    // }).then(function() {
    //     sideMenu.processMonthlyResultsLink.click();
    //     processMonthlyResults.enterData(data.input);
    // 	processMonthlyResults.calculateButton.click().then(function() {
    //         processMonthlyResults.poDeliveryTab.click();
    //         expect(poDelivery.allowableDaysEarlyField.getAttribute('value')).not.toEqual(oldAllowableDaysEarly);
    //         expect(poDelivery.allowableDaysEarlyField.getAttribute('value')).toEqual(newAllowableDaysEarly);
    // 	});
    // });
    // receiving.rateMethodDropdown.element(by.xpath('option[contains(text(),"Scale")]')).click();
    // expect(receiving.rateMethodDropdown.element(by.css('option:checked')).getText()).toEqual('Scale');
    // receiving.rateMethodDropdown.element(by.xpath('option[contains(text(),"Window")]')).click();
    // expect(receiving.rateMethodDropdown.element(by.css('option:checked')).getText()).toEqual('Window');

    // receiving.changeRateMethod('Scale');
    // receiving.rateMethodDropdown.element(by.css('option:checked')).getText().then(function(text) {
    // 	console.log('text: ', text);
    // });
    // });

});

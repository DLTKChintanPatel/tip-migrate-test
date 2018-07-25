//processMonthlyResultsTest.js
var c = require('../../../tools/CommonTools.js');
var using = require('jasmine-data-provider');
var since = require('jasmine2-custom-message');
var loginPage = require('../../../page-objects/LoginPage.js');
var sideMenu = require('../../../page-objects/SideMenu.js')
var topMenu = require('../../../page-objects/TopMenu.js');
var TipGrid = require('../../../page-objects/TipGrid.js');
var processMonthlyResults = require('../../../page-objects/ProcessMonthlyResults.js');
var receivingDelivery = require('../../../page-objects/ProcessMonthlyResults/ReceivingDelivery.js');
var receivingQuality = require('../../../page-objects/ProcessMonthlyResults/ReceivingQuality.js');
var poDelivery = require('../../../page-objects/ProcessMonthlyResults/PODelivery.js');
var correctiveAction = require('../../../page-objects/ProcessMonthlyResults/CorrectiveAction.js');
var nonconformance = require('../../../page-objects/ProcessMonthlyResults/Nonconformance.js');
var qualitative = require('../../../page-objects/ProcessMonthlyResults/Qualitative.js');
var oneMonth = require('../../../page-objects/ProcessMonthlyResults/OneMonth.js');
var threeMonth = require('../../../page-objects/ProcessMonthlyResults/ThreeMonth.js');
var sixMonth = require('../../../page-objects/ProcessMonthlyResults/SixMonth.js');
var twelveMonth = require('../../../page-objects/ProcessMonthlyResults/TwelveMonth.js');
var dataList = require('./pmrdata.module');
var testList = require('./pmrtests.module');
var dataUsed = [];

//TODO: Modify dataList to only include dataSets found in testList


describe('Process Monthly Results', function() {
/*     beforeAll(function() {
        // console.log(JSON.stringify(testList["AUTO-PMR-079"]));
        var k = Object.keys(testList);
        // console.log(k);
        for(var g=0; g<k.length; g++) {
            var tName = k[g];
            var tObj = eval(testList[tName]);
            // console.log(JSON.stringify(tObj));
            //No clue why, but testList is adding each test module as an array with its own name repeated afterwards like:
            // [{testObj},"testname","testname","testname","testname"]
            if(!dataUsed.includes(tObj[0].dataSet)) { dataUsed.push(tObj[0].dataSet); }
        }
        console.log('dataUsed: ', dataUsed);       
		browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
        sideMenu.processMonthlyResultsLink.click();
        browser.wait(expect(browser.getCurrentUrl()).toEqual(receivingDelivery.url), 10000).then(function() {
            processMonthlyResults.receivingDeliveryTab.click();
        });
    }); */

    beforeEach(function() {
        // browser.executeScript('window.scrollTo(0,0);');
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM');
        // sideMenu.processMonthlyResultsLink.click();
        // browser.wait(expect(browser.getCurrentUrl()).toEqual(receivingDelivery.url), 10000).then(function() {
        //     processMonthlyResults.receivingDeliveryTab.click();
        // });
    });

    // afterEach(function() {
    //     // browser.close();
    //     browser.executeScript('window.scrollTo(0,0);').then(function () {
    //         topMenu.logOut();
    //     });
    // });

    // it('has a title', function() {
	// 	expect(browser.getTitle()).toEqual(processMonthlyResults.title);
    // });

    // it('allows the user to enter a supplier ID and correctly loads that supplier\'s name', function() {
    //     processMonthlyResults.supplierIdField.click().clear().sendKeys(d[0].input.supplierId);
    //     expect(processMonthlyResults.supplierIdField.getAttribute('value')).toEqual(d[0].input.supplierId);
    //     browser.sleep(500);
    //     expect(processMonthlyResults.supplierNameField.getAttribute('value')).toEqual(d[0].expected.supplierName);
    // });
    // it('can load the Process Monthly Results URL', function() {
    //     c.goTo(processMonthlyResults.receivingDeliveryUrl);
    //     browser.wait(expect(processMonthlyResults.pmr.isPresent()).toBe(true), 5000).then(function(){
    //         expect(browser.getTitle()).toEqual(processMonthlyResults.title);
    //         expect(browser.getCurrentUrl()).toEqual(receivingDelivery.url);
    //     });
    // });

    using(testList, function(test, testId) {
        var protractorTestName = testId + ' - ' + test.title;
        if(test.requirements[0] != 'None') { protractorTestName = testId + ' - ' + test.requirements + ' - ' + test.title; }
        it(protractorTestName, function() {
            if(test.expected) {
                sideMenu.processMonthlyResultsLink.click();
                processMonthlyResults.enterData(test.input);
                processMonthlyResults.calculateButton.click();
                if(test.expected && test.expected.processMonthlyResults.tabs) {
                    using(test.expected.processMonthlyResults.tabs, function(tab, tabName) {
                        eval(processMonthlyResults[(tabName+'Tab')]).click();
                        if(tab.fields) { c.validateFields(eval(tabName),tab.fields); }
                        if(tab.checkboxes) { c.validateCheckboxes(eval(tabName),tab.checkboxes); }
                        if(tab.radios) { c.validateCheckboxes(eval(tabName),tab.radios); }
                        if(tab.dropdowns) { c.validateDropdowns(eval(tabName),tab.dropdowns); }
                        if(tab.grids) {
                            var keys = Object.keys(tab.grids);
                            for(var g=0; g<keys.length; g++) {
                                var gridName = keys[g];
                                var pageObj = eval(tabName);
                                var gridObj = eval(pageObj[gridName]);
                                var expectedGrid = eval(tab.grids[gridName]);
                                var gridToCheck = new TipGrid(gridObj);
                                expect(gridToCheck.mapGrid()).toEqual(expectedGrid);
                            }
                        }
                    });
                }
            }
            if(test.runTest) {
                test.runTest();
            }
        });
    });


/*

    //Positive data validation tests:
    using(dataList, function(data, dataName) {
        //TODO: Add steps to ensure that certain data is set to expected values first, such as the supplier category
        it(dataName + ' - entered input data from data set ' + data.dataSet, function() {
            //if dataSet exists in testList, then input the data:
            if(dataUsed.includes(dataName)) {
                // c.scrollTo(c.pageBar);
                processMonthlyResults.enterData(data.input);
                // processMonthlyResults.enterSupplier(data.input.processBy,data.input.supplierId);
                // if(data.input.partNumber) { processMonthlyResults.enterPartNumber(data.input.partNumber); }
                // else if(data.input.commodityCode) { processMonthlyResults.enterCommodityCode(data.input.commodityCode); }

                // processMonthlyResults.enterMonth(data.input.month);
                // processMonthlyResults.enterYear(data.input.year);
                processMonthlyResults.calculateButton.click().then(function() {
                    // browser.wait(since("Could not find the loading modal window").expect(c.loadingMessage.isPresent()).toBe(true), 60000).then(function() {
                    //     browser.wait(since("The loading modal window did not close in time").expect(c.loadingMessage.isPresent()).toBe(false), 120000).then(function() {
                    //         //TODO find a way to make this a single function call that properly halts operations until done; have tried and failed. It needs to be made into a promise.
                    //         //I had the validations prior to clicking calculate, but they would sometimes run before the Supplier Name had populated fully, so I moved them here to ensure they were executed in the proper order.
                    //         return;
                    //     });
                    //     return;
                    // });
                    browser.sleep(5000);
                });
            } else {
                console.log("Skipped entering data set " + dataName + " because no tests require it.");
            }
        });

        it(dataName + ' - populates the PMR search fields correctly', function() {
            if(dataUsed.includes(dataName)) {
                if(data.expected.processMonthlyResults.fields) { c.validateFields(processMonthlyResults,data.expected.processMonthlyResults.fields); }
                if(data.expected.processMonthlyResults.radios) { c.validateCheckboxes(processMonthlyResults,data.expected.processMonthlyResults.radios); }
            } else {
                console.log("Skipped validating inputs for data set " + dataName + " because no tests require it.");
            }
        });
        
        using(testList, function(test, testId) {
            if(test.dataSet == data.dataSet) {
                var protractorTestName = testId + ' - ' + test.title;
                if(test.requirements[0] != 'None') { protractorTestName = testId + ' - ' + test.requirements + ' - ' + test.title; }
                it(protractorTestName, function() {
                if(test.runTest) { test.runTest(); }
                if(!processMonthlyResults.scope.isPresent()) {
                    sideMenu.processMonthlyResultsLink.click();
                    processMonthlyResults.enterData(data.input);
                    processMonthlyResults.calculateButton.click();
                }
                if(test.expected && test.expected.processMonthlyResults.tabs) {
                        using(test.expected.processMonthlyResults.tabs, function(tab, tabName) {
                            eval(processMonthlyResults[(tabName+'Tab')]).click();
                            if(tab.fields) { c.validateFields(eval(tabName),tab.fields); }
                            if(tab.checkboxes) { c.validateCheckboxes(eval(tabName),tab.checkboxes); }
                            if(tab.radios) { c.validateCheckboxes(eval(tabName),tab.radios); }
                            if(tab.dropdowns) { c.validateDropdowns(eval(tabName),tab.dropdowns); }
                            if(tab.grids) {
                                var keys = Object.keys(tab.grids);
                                for(var g=0; g<keys.length; g++) {
                                    var gridName = keys[g];
                                    var pageObj = eval(tabName);
                                    var gridObj = eval(pageObj[gridName]);
                                    var expectedGrid = eval(tab.grids[gridName]);
                                    expect(tipGrid.mapGrid(gridObj)).toEqual(expectedGrid);
                                }
                            }
                        });
                    }
                });
            }
        });
    });

    // autopmr123 = function() {
    //     sql.executeQuery("SELECT * FROM RI_PO_LINE_SHIPMENT WHERE PO_NUMBER = '{value from Quantity Ordered column}' AND BUSINESS_UNIT='{value from Business Unit column}'");
    // };

    afterAll(function() {
        topMenu.logOut();
    });
*/
});
//processMonthlyResultsTest.js
var c = require('../../tools/CommonTools.js');
var loginPage = require('../../page-objects/LoginPage.js');
var topMenu = require('../../page-objects/TopMenu.js');
var tipGrid = require('../../page-objects/TipGrid.js');
var d = require('../../data/expected/ProcessMonthlyResultsData.js');
var using = require('jasmine-data-provider');
var since = require('jasmine2-custom-message');
var processMonthlyResults = require('../../page-objects/ProcessMonthlyResults.js');
var receivingDelivery = require('../../page-objects/ProcessMonthlyResults/ReceivingDelivery.js');
var receivingQuality = require('../../page-objects/ProcessMonthlyResults/ReceivingQuality.js');


describe('Process Monthly Results', function() {
	// beforeAll(function() {
	// 	browser.waitForAngularEnabled(false);
	// 	loginPage.fullLogin();
    // });
    

    beforeAll(function() {
		browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
        processMonthlyResults.goTo();
        browser.wait(expect(browser.getCurrentUrl()).toEqual(receivingDelivery.url), 10000).then(function() {
            processMonthlyResults.receivingDeliveryTab.click();
        });
    });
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
    //     browser.wait(expect(processMonthlyResults.pmr.isPresent()).toBeTruthy(), 5000).then(function(){
    //         expect(browser.getTitle()).toEqual(processMonthlyResults.title);
    //         expect(browser.getCurrentUrl()).toEqual(browser.params.baseUrl + browser.params.appUrl + processMonthlyResults.receivingDeliveryUrl);
    //     });
    // });

    using(d, function(data, description) {
        it('allows the user to fill in query data and populates values correctly using data set: ' + data.dataName, function() {
            processMonthlyResults.enterSupplier(data.input.supplierId);
            if(data.input.partNumber) { processMonthlyResults.enterPartNumber(data.input.partNumber); }
            else if(data.input.commodityCode) { processMonthlyResults.enterCommodityCode(data.input.commodityCode); }

            processMonthlyResults.enterMonth(data.input.month);
            processMonthlyResults.enterYear(data.input.year);

            c.validateFields(processMonthlyResults,data.expected.processMonthlyResults.fields);
            c.validateCheckboxes(processMonthlyResults,data.expected.processMonthlyResults.radios);

            processMonthlyResults.calculateButton.click();

            browser.wait(since("The loading modal window did not display in time").expect(c.loadingMessage.isPresent()).toBeTruthy(), 60000).then(function() {
                browser.wait(since("The loading modal window did not close in time").expect(c.loadingMessage.isPresent()).toBe(false), 120000).then(function() {
                    //TODO find a way to make this a single function call that properly halts operations until done; have tried and failed. It needs to be made into a promise.
                    //Do nothing. Just need to wait for the Loading Modal window to go away before moving on to next test.
                });
            });
        });

        using(data.expected.processMonthlyResults.tabs, function(tab, description) {
            it('can correctly calculate data on the '+description+' using data set: ' + data.dataName, function() {
                eval(processMonthlyResults[(description+'Tab')]).click();
                if(tab.fields) { c.validateFields(eval(description),tab.fields); }
                if(tab.checkboxes) { c.validateCheckboxes(eval(description),tab.checkboxes); }
                if(tab.radios) { c.validateCheckboxes(eval(description),tab.radios); }
                if(tab.grids) {
                    tab.grids.forEach(function(grid) {
                        tipGrid.validateTable(grid.gridId,grid.rows);
                    });
                }
            });
        });

/*
        it('can correctly calculate Receiving Delivery data using data set: ' + data.dataName, function() {
            c.validateFields(receivingDelivery,data.expected.receivingDeliveryTab.fields);
            c.validateCheckboxes(receivingDelivery,data.expected.receivingDeliveryTab.radios);
            data.expected.receivingDeliveryTab.grids.forEach(function(grid) {
                tipGrid.validateTable(grid.gridId,grid.rows);
            });
        });


/*       
        it('can correctly calculate Receiving Quality data using data set: ' + data.dataName, function() {
                    processMonthlyResults.receivingQualityTab.click();
                    browser.wait(expect(browser.getCurrentUrl()).toEqual(processMonthlyResults.receivingQualityUrl), 5000).then(function() {
                        c.validateFields(receivingQuality,data.expected.receivingQualityTab.fields);
                        c.validateCheckboxes(receivingQuality,data.expected.receivingQualityTab.checkboxes);
                        data.expected.receivingQualityTab.grids.forEach(function(grid) {
                            tipGrid.validateTable(grid.gridId,grid.rows);
                        });
                    });
        });

        // it('can correctly calculate PO Delivery data using data set: ' + data.dataName, function() {
        //     processMonthlyResults.poDeliveryTab.click();
        //     browser.wait(expect(browser.getCurrentUrl()).toEqual(processMonthlyResults.poDeliveryUrl), 5000).then(function() {
        //         for(x in data.expected.poDeliveryTab.fields) {
        //             var str = 'processMonthlyResults.' + x.toString();
        //             since(x+": #{message}").expect(eval(str).getAttribute('value')).toEqual(data.expected.poDeliveryTab.fields[x]);
        //         }
        //         for(x in data.expected.poDeliveryTab.checkboxes) {
        //             var str = 'processMonthlyResults.' + x.toString();
        //             since(x+": #{message}").expect(eval(str).getAttribute('checked')).toEqual(data.expected.poDeliveryTab.checkboxes[x]);
        //         }
        //         data.expected.poDeliveryTab.grids.forEach(function(grid) {
        //             tipGrid.validateTable(grid.gridId,grid.rows);
        //         });
        //     });
        // });
*/
    });

    // afterEach(function() {
        // Reset page position to avoid element finding errors
        // c.scrollTo(processMonthlyResults.pmr);
        // var processMonthlyResults = null;
    // });

    afterAll(function() {
        topMenu.logOut();
    });
});
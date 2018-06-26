//processMonthlyResultsTest.js
var c = require('../../../tools/CommonTools.js');
var using = require('jasmine-data-provider');
var since = require('jasmine2-custom-message');
var loginPage = require('../../../page-objects/LoginPage.js');
var topMenu = require('../../../page-objects/TopMenu.js');
var tipGrid = require('../../../page-objects/TipGrid.js');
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
    beforeAll(function() {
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
    //         expect(browser.getCurrentUrl()).toEqual(receivingDelivery.url);
    //     });
    // });

    //Positive data validation tests:
    using(dataList, function(data, dataName) {
        it(dataName + ' - entered input data from data set ' + data.dataSet, function() {
            //if dataSet exists in testList, then input the data:
            if(dataUsed.includes(dataName)) {
                c.scrollTo(c.pageBar);
                processMonthlyResults.enterSupplier(data.input.processBy,data.input.supplierId);
                if(data.input.partNumber) { processMonthlyResults.enterPartNumber(data.input.partNumber); }
                else if(data.input.commodityCode) { processMonthlyResults.enterCommodityCode(data.input.commodityCode); }

                processMonthlyResults.enterMonth(data.input.month);
                processMonthlyResults.enterYear(data.input.year);
                processMonthlyResults.calculateButton.click().then(function() {
                    // browser.wait(since("Could not find the loading modal window").expect(c.loadingMessage.isPresent()).toBeTruthy(), 60000).then(function() {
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
                if(test.expected.processMonthlyResults.tabs) {
                    var protractorTestName = testId + ' - ' + test.title;
                    if(test.requirements[0] != 'None') { protractorTestName = testId + ' - ' + test.requirements + ' - ' + test.title; }
                    it(protractorTestName, function() {
                        using(test.expected.processMonthlyResults.tabs, function(tab, tabName) {
                            eval(processMonthlyResults[(tabName+'Tab')]).click();
                            if(tab.custom) { eval(tab.custom); }
                            if(tab.fields) { c.validateFields(eval(tabName),tab.fields); }
                            if(tab.checkboxes) { c.validateCheckboxes(eval(tabName),tab.checkboxes); }
                            if(tab.radios) { c.validateCheckboxes(eval(tabName),tab.radios); }
                            if(tab.grids) {
                                //Still need to test below code to grab key as name and use the new, improved validateGrid function:
                                var keys = Object.keys(tab.grids);
                                for(var g=0; g<keys.length; g++) {
                                    var gridName = keys[g];
                                    var pageObj = eval(tabName);
                                    var gridObj = eval(pageObj[gridName]);
                                    var expectedGrid = eval(tab.grids[gridName]);
                                    tipGrid.validateGrid(gridObj,expectedGrid,gridName);
                                }
                                // tab.grids.forEach(function(grid, index) {
                                //     var gridName = keys[index];
                                //     var pageObj = eval(tabName);
                                //     var gridObj = eval(pageObj[gridName]);
                                //     tipGrid.validateGrid(gridObj,grid,gridName);
                                // });
                            }
                        });
                    });
                }
            }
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

    autopmr091 = function() {
        receivingDelivery.receivedPiecesField.getAttribute('value').then(function(text) {
            var piecesTotal = parseFloat(text);
            // console.log('piecesTotal: ', piecesTotal);
            receivingDelivery.earlyPiecesField.getAttribute('value').then(function(text) {
                var piecesEarly = parseFloat(text);
                // console.log('piecesEarly: ', piecesEarly);
                receivingDelivery.latePiecesField.getAttribute('value').then(function(text) {
                    var piecesLate = parseFloat(text);
                    // console.log('piecesLate: ', piecesLate);
                    var result = ((piecesTotal - (piecesEarly + piecesLate)) / piecesTotal) * 100;
                    // console.log('result: ', result);
                    var expectedResult = (+result.toFixed(2)).toString();
                    // console.log('AUTO-PMR-091 expected result: ', expectedResult);
                    expect(receivingDelivery.percentOnTimePiecesField.getAttribute('value')).toEqual(expectedResult);
                });
            });
        });
    };

    autopmr092 = function() {
        var calculatedReceivedPieces = 0;
        // console.log("calculatedReceivedPieces set to " + calculatedReceivedPieces);
        // console.log("Started calculating received pieces");
        var tg = receivingDelivery.receivingDeliveryGrid;
        var headers = tg.$('tr.dx-header-row').$$('td');
        var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
        var actualHeaders = [];
        var lotQuantityIndex = 0;

        headers.each(function(header) {
            c.scrollTo(header);
            header.getText().then(function(text) {
                actualHeaders.push(text);
                // console.log('Added header: "'+ text + '"');
            });
        }).then(function() {
            lotQuantityIndex = actualHeaders.indexOf("Lot Quantity");
            // console.log('lotQuantityIndex: ', lotQuantityIndex);
            rows.each(function(row, x) {
                var cells = row.$$('td');
                cells.each(function(cell, y) {
                    // console.log("Checking cell at coord: " + x + ", " + y);
                    if(y == lotQuantityIndex) {
                        // console.log("Found Lot Quantity column in row " + x);
                        c.scrollTo(cell);
                        cell.getText().then(function(text) {
                            calculatedReceivedPieces += parseFloat(text);
                            // console.log('Expected total now equals: ',calculatedReceivedPieces);
                        })
                    }
                });
            });
        }).then(function() {
            // console.log("AUTO-PMR-092 - Expecting receivedPiecesField to equal: " + calculatedReceivedPieces);
            since('ReceivingDelivery.receivedPiecesField: #{message}').expect(receivingDelivery.receivedPiecesField.getAttribute('value')).toEqual(calculatedReceivedPieces.toString());
        });
    };

    /* autopmr093 = function() {
        var calculatedEarlyPieces = 0;
        var calculatedEarlyLots = 0;
        // console.log("calculatedEarlyPieces set to " + calculatedEarlyPieces);
        // console.log("Started calculating received pieces");
        var tg = receivingDelivery.receivingDeliveryGrid;
        var headers = tg.$('tr.dx-header-row').$$('td');
        var rows = tg.$('div.dx-datagrid-rowsview').$('table.dx-datagrid-table').$$('tr.dx-data-row');
        var actualHeaders = [];
        var allowableDaysEarly = 0;
        // var lotQuantityIndex = 0;
        //TODO Technically I shouldn't read this value from this screen, I should read it from the Supplier Category
        receivingDelivery.allowableDaysEarlyField.getAttribute('value').then(function(text) {
            allowableDaysEarly = parseInt(text);
            console.log('allowableDaysEarly: ', allowableDaysEarly);
        });

        headers.each(function(header) {
            header.getAttribute('innerText').then(function(text) {
                actualHeaders.push(text);
                // console.log('Added header: "'+ text + '"');
            });
        }).then(function() {
            // daysEarlyIndex = actualHeaders.indexOf("Days Early");
            // console.log('daysEarlyIndex: ', daysEarlyIndex);
            // lotQuantityIndex = actualHeaders.indexOf("Lot Quantity");
            // console.log('lotQuantityIndex: ', lotQuantityIndex);
            // var isEarly = false;


            var actualRows = rows.map(function (tr) {
				var row = {};
				actualHeaders.forEach(function(header, headerIndex) {
					//headerIndex must be increased by 1 here because xpath node indexes start at 1, not 0
					//using getAttribute('innerText') instead of getText() because the latter can't grab text for elements that are off screen (some tables are really big)
					row[header] = tr.element(by.xpath('td[' + (headerIndex+1) + ']')).getAttribute('innerText');
                });
				return row;
			});
			return actualRows;
		}).then(function(actualRows) {
            for(row in actualRows) {
                row["Days Early"].getAttribute('innerText').then(function(daysEarly) {
                    console.log('daysEarly: ', daysEarly);
                    if(parseInt(daysEarly) > allowableDaysEarly) {
                        calculatedEarlyLots++;
                        row["Lot Quantity"].getAttribute('innerText').then(function(lotQuantity) {
                            console.log('lotQuantity: ', lotQuantity);
                            calculatedEarlyPieces += parseInt(lotQuantity);
                            console.log('Expected total now equals: ',calculatedEarlyPieces);
                        });
                    }
                });
            }
            console.log("AUTO-PMR-093 - Expecting earlyPiecesField to equal: " + calculatedEarlyPieces);
            console.log("AUTO-PMR-093 - Expecting earlyLotsField to equal: " + calculatedEarlyLots);
            expect(receivingDelivery.earlyPiecesField.getAttribute('value')).toEqual(calculatedEarlyPieces.toString());
            expect(receivingDelivery.earlyLotsField.getAttribute('value')).toEqual(calculatedEarlyLots.toString());
		});
        //     rows.each(function(row, x) {
        //         isEarly = false;
        //         var cells = row.$$('td');
        //         cells.each(function(cell, y) {
        //             if(y == daysEarlyIndex) {
        //                 cell.getText().then(function(text) {
        //                     if(parseInt(text) > allowableDaysEarly) {
        //                         console.log("days early: " + parseInt(text));
        //                         isEarly = true;
        //                     }
        //                 });
        //             }
        //             // console.log("Checking cell at coord: " + x + ", " + y);
        //             if(y == lotQuantityIndex && isEarly == true) {
        //                 // console.log("Found Lot Quantity column in row " + x);
        //                 c.scrollTo(cell);
        //                 cell.getText().then(function(text) {
        //                     calculatedEarlyPieces += parseInt(text);
        //                     console.log('Expected total now equals: ',calculatedEarlyPieces);
        //                 })
        //             }
        //         });
        //     });
        // }).then(function() {
        //     console.log("AUTO-PMR-093 - Expecting earlyPiecesField to equal: " + calculatedEarlyPieces);
        //     expect(receivingDelivery.earlyPiecesField.getAttribute('value')).toEqual(calculatedEarlyPieces.toString());
        // });
    }; */

    //calculate final Receiving Delivery Rating using following equation: 
    //((% On Time Pieces * Delivery Weighting of Pieces) + (% On Time Lots * Delivery Weighting of Lots)) / 100
    autopmr098 = function(piecesWeight,lotsWeight) {
        receivingDelivery.percentOnTimePiecesField.getAttribute('value').then(function(text) {
            var percentOnTimePieces = parseFloat(text);
            receivingDelivery.percentOnTimeLotsField.getAttribute('value').then(function(text) {
                var percentOnTimeLots = parseFloat(text);
                //TODO Fix below: It seems to ignore decimals? Should come out to 78.17 for this test, but comes out as 78.
                    var result = (((percentOnTimePieces * piecesWeight) + (percentOnTimeLots * lotsWeight)) / 100).toFixed(2);
                    console.log('result: ', result);
                    var expectedResult = (+result).toString();
                    console.log('AUTO-PMR-098 expected result: ', expectedResult);
                    expect(receivingDelivery.riDeliveryRatingField.getAttribute('value')).toEqual(expectedResult);
            });
        });
    };

    // autopmr123 = function() {
    //     sql.executeQuery("SELECT * FROM RI_PO_LINE_SHIPMENT WHERE PO_NUMBER = '{value from Quantity Ordered column}' AND BUSINESS_UNIT='{value from Business Unit column}'");
    // };

    // afterEach(function() {
        // Reset page position to avoid element finding errors
        // c.scrollTo(processMonthlyResults.pmr);
        // var processMonthlyResults = null;
    // });

    afterAll(function() {
        topMenu.logOut();
    });
});
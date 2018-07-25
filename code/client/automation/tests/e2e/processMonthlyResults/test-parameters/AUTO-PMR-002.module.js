'use strict';
var testId = 'AUTO-PMR-002';
var dataSet = 'PMR007';
var path = require('./path.js');
var datapath = path.data + 'databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var since = require('jasmine2-custom-message');
var TipGrid = require(path.pos + 'TipGrid.js');
var sideMenu = require(path.pos + 'SideMenu.js')
var lm = require(path.pos + 'Modals/LoadingModal.js');
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var receivingDelivery = require(path.pos + 'ProcessMonthlyResults/ReceivingDelivery.js');
var receivingQuality = require(path.pos + 'ProcessMonthlyResults/ReceivingQuality.js');
var correctiveAction = require(path.pos + 'ProcessMonthlyResults/CorrectiveAction.js');
var nonconformance = require(path.pos + 'ProcessMonthlyResults/Nonconformance.js');
var sql = require(path.tools + 'SQLTools.js');
var Chance = require('chance');
var chance = new Chance();
var self = this;

try {
    var data = require(datapath + dataSet + '.module.js');
    module.exports = {
        id: testId,
        title: 'Process Monthly Results by Supplier and Part Number',
        dataSet: dataSet,
        // input: data.input,
        requirements: ['None'],
        // expected: {
        //     processMonthlyResults: {
        //         tabs: data.expected.processMonthlyResults.tabs
        //     }
        // },
        runTest: function () {
            this.testFunction();
        },
        testFunction: function () {
            var self = this;
            // var supplierQuery = 'select V_NUMBER,SR_CATEGORY from G_VENDOR where BUSINESS_UNIT = \'ORA\' and PARENT_V_NUMBER is null';
            // var query = 'select * from ri_record where qty_destroyed > 0';
            // sql.query(supplierQuery).then(function(supplierResult) {
            // console.log(supplierResult[0]);
            // var supplierId = chance.integer({min:0,max:supplierResult.length-1});
            // var recordQuery = 'select supplier,part_number,date_rec from ri_record where business_unit = \'ORA\' and part_number is not null and date_rec is not null and supplier =\'' + supplierId + '\' order by date_rec';
            var recordQuery = 'SELECT RI_RECORD.SUPPLIER AS SUPPLIER,RI_RECORD.PART_NUMBER AS PART_NUMBER,RI_RECORD.DATE_REC AS DATE_REC FROM RI_RECORD INNER JOIN G_VENDOR ON RI_RECORD.SUPPLIER = G_VENDOR.V_NUMBER AND RI_RECORD.DATE_REC IS NOT NULL AND RI_RECORD.PART_NUMBER IS NOT NULL AND G_VENDOR.PARENT_V_NUMBER IS NULL AND G_VENDOR.BUSINESS_UNIT = \'ORA\' AND RI_RECORD.BUSINESS_UNIT = \'ORA\'';
    
            sql.query(recordQuery).then(function (result) {
                // self.data = result;
                console.log('Size of returned results: ' + result.length);
                // console.log('First Query result: ' + JSON.stringify(result[0]));
                var num = chance.integer({
                    min: 0,
                    max: result.length - 1
                });
                console.log('num: ', num);
                // self.input = {
                //     processBy: 'byPartNumberRadio',
                //     supplierId: result[num]['SUPPLIER'],
                //     // supplierId: supplierId,
                //     partNumber: result[num]['PART_NUMBER'],
                //     month: ((result[num]['DATE_REC'].getMonth()) + 1),
                //     year: (result[num]['DATE_REC'].getFullYear())
                // };
                // console.log('Input used: ' + JSON.stringify(self.input));
                console.log('Input used: ' + JSON.stringify(result[num]));
                // });
            // });
            // .then(function () {
                sideMenu.processMonthlyResultsLink.click();
                processMonthlyResults.enterData(
                    {
                        processBy: 'byPartNumberRadio',
                        supplierId: result[num]['SUPPLIER'],
                        // supplierId: supplierId,
                        partNumber: result[num]['PART_NUMBER'],
                        month: ((result[num]['DATE_REC'].getMonth()) + 1),
                        year: (result[num]['DATE_REC'].getFullYear())
                    }
                );
                processMonthlyResults.calculateButton.click();

                var tabStrs = ['receivingDelivery', 'receivingQuality', 'correctiveAction', 'nonconformance'];
                var receivingDeliveryFields = ['riDeliveryRatingField'];
                var receivingQualityFields = ['riQualityRatingField'];
                var correctiveActionFields = ['trueCaRatingField', 'finalCaRatingField'];
                var nonconformanceFields = ['trueNcRatingField', 'finalNcRatingField'];

                tabStrs.forEach(function (tabStr) {
                    var tabLink = eval('processMonthlyResults.' + tabStr + 'Tab');
                    browser.getCurrentUrl().then(function(currentUrl) {
                        if(currentUrl == eval(tabStr+'.url')) {
                            //Do Nothing
                            console.log('Already on the ' + tabStr + ' tab.');
                        } else {
                            tabLink.click();
                        }
                    });
                    var gridToCheck = eval(tabStr + '.' + tabStr + 'Grid');
                    var tipGrid = new TipGrid(gridToCheck);
                    tipGrid.mapColumns(["Part Number"]).then(function (rows) {
                        if (rows.length > 0) {
                            rows.forEach(function (row) {
                                since('Rating calculation should only use part number \'#{expected}\' but it includes part number \'#{actual}\'').expect(row["Part Number"]).toBe(result[num]['PART_NUMBER']);
                            });
                        }
                    });
                    var fieldsToCheck = eval(tabStr + 'Fields');
                    fieldsToCheck.forEach(function (field) {
                        var fieldStr = tabStr + '.' + field;
                        var elem = eval(fieldStr);
                        elem.getAttribute('value').then(function (value) {
                            since('typeof parseFloat(' + fieldStr + ') did not return \'number\'').expect(typeof parseFloat(value)).toBe('number');
                            // console.log(fieldStr + ' parseFloat(value): ', parseFloat(value));
                            since('isNaN(parseFloat(' + fieldStr + ')) returned true.').expect(isNaN(parseFloat(value))).toBe(true);
                            since(fieldStr + ' was an empty string.').expect(value).not.toBe('');
                            since(fieldStr + ' was an empty string.').expect(value).not.toBe(' ');
                            since(fieldStr + '\'s value was falsy.').expect(value).toBeTruthy();
                        });
                    });
                });
            });

        }
    }
} catch (e) {
    console.log('Unable to run ' + testId + '. Data set ' + dataSet + ' does not exist for database: ' + browser.params.database.user + '@' + browser.params.database.server);
}

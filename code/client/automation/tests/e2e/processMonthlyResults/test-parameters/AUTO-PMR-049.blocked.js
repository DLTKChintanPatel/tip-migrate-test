'use strict';
var path = require('./path.js');
var since = require('jasmine2-custom-message');
var sideMenu = require(path.pos + 'SideMenu.js')
var loginPage = require(path.pos + 'LoginPage.js');
var TipGrid = require(path.pos + 'TipGrid.js');
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var receivingDelivery = require(path.pos + '/ProcessMonthlyResults/ReceivingDelivery.js');
var em = require(path.pos + '/Modals/ErrorModal.js');
var sql = require(path.tools + 'SQLTools.js');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-049';
test.requirements = 'SM-REQ-289';
test.description = 'The Application shall use the "Work Days Calender" when calculating rating.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        var chance = new Chance();
        var recordQuery = 'SELECT r.supplier AS SUPPLIER,r.date_rec AS DATE_REC FROM ri_record r INNER JOIN g_vendor g ON r.supplier = g.v_number AND r.date_rec IS NOT NULL AND g.parent_v_number IS NULL AND g.business_unit = \'' + businessUnit + '\' AND r.business_unit = \'' + businessUnit + '\'';
        sql.query(recordQuery).then(function (result) {
            console.log('Size of returned results: ' + result.length);
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.input = {
                processBy: 'bySupplierRadio',
                supplierId: result[num]['SUPPLIER'],
                // supplierId: supplierId,
                month: ((result[num]['DATE_REC'].getMonth()) + 1),
                year: (result[num]['DATE_REC'].getFullYear())
            };
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
            test.expectedFromDate = test.input.month.toString() + '/01/' + test.input.year.toString();
            test.lastDate = new Date(test.input.year, test.input.month, 0);
            test.lastDay = test.lastDate.getDate();
            test.expectedToDate = test.input.month.toString() + '/' + test.lastDay + '/' + test.input.year.toString();
            var workDaysQuery = 'select d.calendar_date as "WORKDAY", d.work_day as "ISWORKDAY" from g_work_days d where d.calendar_date BETWEEN TO_DATE(\'' + test.expectedFromDate.toString() + '\', \'MM/DD/YYYY\') AND TO_DATE(\'' + test.expectedToDate.toString() + '\', \'MM/DD/YYYY\') AND d.business_unit = \'' + businessUnit + '\'';
            sql.query(workDaysQuery).then(function (result) {
                console.log('Size of returned results: ' + result.length);
                console.log('result: ', result);
                test.workDays = result;
                test.workDays.forEach(function(row) {
                    var x = row["WORKDAY"];
                    var month = ('0'+(x.getMonth()+1).toString()).slice(-2);
                    // console.log('month: ', month);
                    // console.log('x.getMonth()+1: ', x.getMonth()+1);
                    var day = ('0'+(x.getDate().toString())).slice(-2);
                    var year = x.getFullYear().toString();
                    row["WORKDAY"] = month + '/' + day + '/' + year;
                    if(row["ISWORKDAY"] === 'T') {
                        row["ISWORKDAY"] = true;
                    } else {
                        row["ISWORKDAY"] = false;
                    }
                });
                console.log('test.workDays: ', test.workDays);

            });
        });

        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
    });


    it('Should only return results for days that are considered work days', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(test.input);
            processMonthlyResults.calculateButton.click();

            var tipGrid = new TipGrid(receivingDelivery.receivingDeliveryGrid);
            var daysOnGrid = new Array();

            tipGrid.mapColumns(["Date Received"]).then(function (rows) {
                since('The grid is empty. Need to find different data to rerun this test with.').expect(rows.length > 0).toBe(true);
                rows.forEach(function (row) {
                    if(!daysOnGrid.includes(row["Date Received"])) {
                        daysOnGrid.push(row["Date Received"]);
                    }
                });

                daysOnGrid.forEach(function(day) {
                    var workDaysIndex = test.workDays.findIndex(obj => {
                        return obj["WORKDAY"] === day;
                    });
                    since('Rating calculation should only include dates that are work days.').expect(test.workDays[workDaysIndex]["ISWORKDAY"]).toBe(true);
                })
            });
        });
    });
});

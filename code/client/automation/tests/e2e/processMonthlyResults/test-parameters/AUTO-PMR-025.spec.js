'use strict';
var path = require('./path.js');
var since = require('jasmine2-custom-message');
var TipGrid = require(path.pos + 'TipGrid.js');
var sideMenu = require(path.pos + 'SideMenu.js')
var loginPage = require(path.pos + 'LoginPage.js');
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var receivingDelivery = require(path.pos + 'ProcessMonthlyResults/ReceivingDelivery.js');
var em = require(path.pos + 'Modals/ErrorModal.js');
var sql = require(path.tools + 'SQLTools.js');
var Chance = require('chance');
// var dataSet = require('./AUTO-PMR-025.data.js');
var test = this;
test.id = 'AUTO-PMR-025';
test.requirements = 'SM-REQ-267';
test.description = 'The Application shall only use receiving data for receivers where the Inspection Origin = \'R\'';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var sQuery = 'select * from ri_record r inner join g_vendor g on g.v_number = r.supplier where r.insp_origin = \'S\' and r.date_rec is not null and g.parent_v_number is null and g.business_unit = \'' + businessUnit + '\' and r.business_unit = \'' + businessUnit + '\'';
        var sQuery = 'select * from ri_record r inner join g_vendor g on g.v_number = r.supplier where r.insp_origin = \'S\' and r.date_rec is not null and g.parent_v_number is null and g.business_unit = \'' + businessUnit + '\' and r.business_unit = \'' + businessUnit + '\'';
        sql.query(sQuery).then(function (result) {
            console.log('Size of returned results: ' + result.length);
            // test.sRecords = result;
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.input = {
                processBy: 'bySupplierRadio',
                supplierId: result[num]['SUPPLIER'],
                month: ((result[num]['DATE_REC'].getMonth()) + 1),
                year: (result[num]['DATE_REC'].getFullYear())
            };
            // day = ('0' + currentDate.getDate()).slice(-2),


            test.expectedFromDate = test.input.month.toString() + '/01/' + test.input.year.toString();
            test.lastDate = new Date(test.input.year, test.input.month, 0);
            test.lastDay = test.lastDate.getDate();
            test.expectedToDate = test.input.month.toString() + '/' + test.lastDay + '/' + test.input.year.toString();
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));

            var rQuery = 'select r.date_rec as "Date Received" from ri_record r where r.insp_origin = \'R\' and r.supplier = \'' + test.input.supplierId + '\' and r.date_rec between to_date(\'' + test.expectedFromDate + '\', \'MM/DD/YYYY\') and to_date(\'' + test.expectedToDate + '\', \'MM/DD/YYYY\') and r.business_unit = \'' + businessUnit + '\'';

            sql.query(rQuery).then(function (sub_result) {
                console.log('sub_result: ', sub_result);
                test.expectedDates = new Array();

                sub_result.forEach(function(row) {
                    var x = row["Date Received"];
                    var month = ('0'+(x.getMonth()+1).toString()).slice(-2);
                    var day = ('0'+(x.getDate().toString())).slice(-2);
                    var year = x.getFullYear().toString();
                    var fullDate = month + '/' + day + '/' + year;
                    test.expectedDates.push(fullDate);
                });

                console.log('test.expectedDates: ', test.expectedDates);
            });
        });
    });


    it('Should only display records with inspection origin \'R\'', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
        });

        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        since('An error message displayed when there should\'t be one.').expect(em.scope.isPresent()).toBe(false);

        var tipGrid = new TipGrid(receivingDelivery.receivingDeliveryGrid);
        tipGrid.mapColumns(["Date Received"]).then(function (rows) {
            console.log('rows: ', rows);
            since('No results returned in grid; need to find other data to run this test.').expect(rows.length > 0).toBe(true);
            rows.forEach(function (row) {
                expect(test.expectedDates.includes(row["Date Received"])).toBe(true);
                // since('Receiving Delivery Grid should only have records in the month of \'#{expected}\' but it includes records from the month of \'#{actual}\'').expect((dateReceived.getMonth()+1)).toBe(test.input.month);
                // since(tab.pageObj.name + ' grid should only have records in the year of \'#{expected}\' but it includes records from the year of \'#{actual}\'').expect(dateReceived.getFullYear()).toBe(test.input.year);
            });
        });
    });
});

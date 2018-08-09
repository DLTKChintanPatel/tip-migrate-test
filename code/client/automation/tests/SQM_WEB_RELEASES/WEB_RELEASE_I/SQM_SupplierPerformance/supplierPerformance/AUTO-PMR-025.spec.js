'use strict';
var TipGrid = requirePO('TipGrid');
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var receivingDelivery = requirePO('ProcessMonthlyResults/ReceivingDelivery');
var em = requirePO('Modals/Error');
var sql = requireHelper('SQLTools');
var Chance = require('chance');
// var dataSet = require('./AUTO-PMR-025.data');
var test = this;
test.id = 'AUTO-PMR-025';
test.requirements = 'SM-REQ-267';
test.description = 'The Application shall only use receiving data for receivers where the Inspection Origin = \'R\'';

/*TODO: Find fix for the following date issue:
Database stores dates as +0 UTC
Front-end displays them at -4 UTC (Where is this setting stored? Is it in the user object passed from the API?)
My code treats them as -5/-6 UTC

See example test output for this test (formatted so the dates line up vertically):
--------------------------------------------------------------------------
    Straight from the database:
--------------------------------------------------------------------------
sub_result:  [  { 'Date Received': 2018-02-24T03:52:44.000Z },
                { 'Date Received': 2018-02-15T05:00:00.000Z },
                { 'Date Received': 2018-02-06T20:28:05.000Z } ]
--------------------------------------------------------------------------
    Converted in my code from the above:
--------------------------------------------------------------------------
test.expectedDates:  [             '02/23/2018', 
                                   '02/14/2018', 
                                   '02/06/2018' ]
--------------------------------------------------------------------------
    Pulled off the screen from the grid:
--------------------------------------------------------------------------
rows:  [        { 'Date Received': '02/23/2018' },
                { 'Date Received': '02/15/2018' },
                { 'Date Received': '02/06/2018' } ]
--------------------------------------------------------------------------
*/
describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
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
        go.to(processMonthlyResults);
    });


    it('Should only display records with inspection origin \'R\'', function () {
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

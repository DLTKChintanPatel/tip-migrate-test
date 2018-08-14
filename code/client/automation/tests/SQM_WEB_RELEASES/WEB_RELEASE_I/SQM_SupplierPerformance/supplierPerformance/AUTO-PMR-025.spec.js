'use strict';
var TipGrid = requirePO('TipGrid');
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var receivingDelivery = requirePO('ProcessMonthlyResults/ReceivingDelivery');
var em = requirePO('Modals/Error');
var sql = requireHelper('SQLTools');
var c = requireHelper('CommonTools');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-025';
test.requirements = 'SM-REQ-267';
test.description = 'The Application shall only use receiving data for receivers where the Inspection Origin = \'R\'';

/*WARNING: Avoid using javascript's Date() function when possible or this can happen:

SOLVED: Use TO_CHAR(date, 'MM/DD/YYYY') to get date as string in the correct timezone the database and front end use. 
        Use 'MM' to get month and 'YYYY' to get just the year.

Database stores dates as -5 UTC
Front-end displays them at -5 UTC (Where is this setting stored? Is it in the user object passed from the API?)
Javascript's Date() seems to treat them as -6 UTC - Avoid using Date() when involving timestamps; keep them as strings.

See example test output for this test prior to using the TO_CHAR query method (formatted so the dates line up vertically):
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
        var recordQuery = 'select r.supplier as "SUPPLIER", to_char(r.date_rec, \'MM\') as "MONTH", to_char(r.date_rec, \'YYYY\') as "YEAR" from ri_record r inner join g_vendor g on g.v_number = r.supplier and g.business_unit = r.business_unit where r.insp_origin = \'S\' and r.date_rec is not null and g.parent_v_number is null and r.business_unit = \'' + businessUnit + '\'';
        sql.query(recordQuery).then(function (result) {
            console.log('Size of returned results: ' + result.length);
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            test.input = {
                processBy: 'bySupplierRadio',
                supplierId: result[num]['SUPPLIER'],
                month: result[num]['MONTH'],
                year: result[num]['YEAR']
            };

            //Using the Date() function here is fine because I'm pulling from a string that's already correct
            // and it's working with whole days rather than hours and timezones.
            test.expectedFromDate = test.input.month + '/01/' + test.input.year;
            test.lastDate = new Date(test.input.year, test.input.month, 0);
            test.lastDay = test.lastDate.getDate();
            test.expectedToDate = test.input.month + '/' + test.lastDay + '/' + test.input.year;
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));

            var rQuery = 'select r.supplier as "Supplier", r.receiver_num as "Receiver Number", r.part_number as "Part Number", r.po_number as "PO Number", r.line_number as "PO Line Number", to_char(r.date_rec, \'MM/DD/YYYY\') as "Date Received" from ri_record r where r.insp_origin = \'R\' and r.supplier = \'' + test.input.supplierId + '\' and r.date_rec between to_date(\'' + test.expectedFromDate + '\', \'MM/DD/YYYY\') and to_date(\'' + test.expectedToDate + '\', \'MM/DD/YYYY\') and r.business_unit = \'' + businessUnit + '\'';

            sql.query(rQuery).then(function (sub_result) {
                // console.log('rQuery result: ', sub_result);
                test.rRecords = sub_result;
                // c.cleanseQueryData(test.rRecords);
                console.log('test.rRecords: ', test.rRecords);
            });

            var sQuery = 'select r.supplier as "Supplier", r.receiver_num as "Receiver Number", r.part_number as "Part Number", r.po_number as "PO Number", r.line_number as "PO Line Number", to_char(r.date_rec, \'MM/DD/YYYY\') as "Date Received" from ri_record r where r.insp_origin = \'S\' and r.supplier = \'' + test.input.supplierId + '\' and r.date_rec between to_date(\'' + test.expectedFromDate + '\', \'MM/DD/YYYY\') and to_date(\'' + test.expectedToDate + '\', \'MM/DD/YYYY\') and r.business_unit = \'' + businessUnit + '\'';

            sql.query(sQuery).then(function (sub_result) {
                console.log('sQuery result: ', sub_result);
                test.sRecords = sub_result;
                // c.cleanseQueryData(test.sRecords);
            });
        });
        go.to(processMonthlyResults);
    });


    it('Should only display records with inspection origin \'R\'', function () {
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        since('An error message displayed when there should\'t be one.').expect(em.scope.isPresent()).toBe(false);

        var tipGrid = new TipGrid(receivingDelivery.receivingDeliveryGrid);
        tipGrid.mapColumns(["Supplier", "Receiver Number", "Part Number", "PO Number", "PO Line Number", "Date Received"]).then(function (rows) {
            console.log('rows: ', rows);
            since('No results returned in grid; need to find other data to run this test.').expect(rows.length > 0).toBe(true);
            since('The grid does not match the records pulled from the database: #{message}').expect(rows).toEqual(test.rRecords);
            test.sRecords.forEach(function(sRecord, index) {
                rows.forEach(function(row) {
                    since('Grid contains a row it should not: ' + JSON.stringify(sRecord)).expect(row).not.toEqual(sRecord);
                });
            });
        });
    });
});

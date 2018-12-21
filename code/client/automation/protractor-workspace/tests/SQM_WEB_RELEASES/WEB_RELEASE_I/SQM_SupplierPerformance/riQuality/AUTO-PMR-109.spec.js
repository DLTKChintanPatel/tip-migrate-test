'use strict';
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var receivingQuality = requirePO('ProcessMonthlyResults/ReceivingQuality');
var sql = requireHelper('SQLTools');
var Chance = require('chance');
var t = requireHelper('CommonTests');
var test = this;
test.id = 'AUTO-PMR-109';
test.requirements = 'SM-REQ-1856';
test.description = 'The Application shall display number of pieces and lot rejected for the period.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var recordQuery = 'SELECT r.supplier AS SUPPLIER, to_char(r.date_rec, \'MM\') as "MONTH", to_char(r.date_rec, \'YYYY\') as "YEAR" FROM ri_record r INNER JOIN g_vendor g ON r.supplier = g.v_number WHERE r.qty_rejected > 0 AND r.lot_qty > 0 AND r.date_rec IS NOT NULL AND g.parent_v_number IS NULL AND g.business_unit = \'' + businessUnit + '\' AND r.business_unit = \'' + businessUnit + '\'';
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
                month: result[num]['MONTH'],
                year: result[num]['YEAR']
            };

            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
        });
        go.to(processMonthlyResults);
    });

    it('Should display the number of pieces rejected for the reporting period', function () {
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        go.to(receivingQuality);

        var field = {name: 'Rejected Pieces Field',elem: receivingQuality.rejectedPiecesField};
        since(field.name + ' is not present on screen.').expect(field.elem.isPresent()).toBe(true);
        t.containsNumber(field);
    });

    it('Should display the number of lots rejected for the reporting period', function () {
        var field = {name: 'Rejected Lots Field',elem: receivingQuality.rejectedLotsField};
        since(field.name + ' is not present on screen.').expect(field.elem.isPresent()).toBe(true);
        t.containsNumber(field);
    });
});

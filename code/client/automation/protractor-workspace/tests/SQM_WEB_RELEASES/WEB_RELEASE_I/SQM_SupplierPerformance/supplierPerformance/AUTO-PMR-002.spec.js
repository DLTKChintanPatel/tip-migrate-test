'use strict';
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var sql = requireHelper('SQLTools');
var em = requirePO('Modals/Error');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-002';
test.requirements = 'No Matching Requirements';
//AUTO-PMR-023 checks if rating is actually calculated
test.description = 'Process Monthly Results Can be calculated by Supplier and Part Number';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var recordQuery = 'SELECT R.SUPPLIER AS SUPPLIER,R.PART_NUMBER AS PART_NUMBER,to_char(r.date_rec, \'MM\') as "MONTH", to_char(r.date_rec, \'YYYY\') as "YEAR" FROM RI_RECORD R INNER JOIN G_VENDOR G ON R.SUPPLIER = G.V_NUMBER AND R.DATE_REC IS NOT NULL AND R.PART_NUMBER IS NOT NULL AND G.PARENT_V_NUMBER IS NULL AND G.BUSINESS_UNIT = \'' + businessUnit + '\' AND R.BUSINESS_UNIT = \'' + businessUnit + '\'';
        // var failQuery = 'select * from ri_record where date_rec > sysdate';
        sql.query(recordQuery).then(function (result) {
            since('No usable data returned from SQL query.').expect(result.length > 0).toBe(true);
            console.log('Size of returned results: ' + result.length);
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.input = {
                processBy: 'byPartNumberRadio',
                supplierId: result[num]['SUPPLIER'],
                // supplierId: supplierId,
                partNumber: result[num]['PART_NUMBER'],
                month: result[num]['MONTH'],
                year: result[num]['YEAR']
            };
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });
        go.to(processMonthlyResults);
    });


    it('Should not display an error message when calculating supplier rating by Part Number', function () {
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        since('An error message displayed when there should\'t be one.').expect(em.scope.isPresent()).toBe(false);
    });
});

'use strict';
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var poDelivery = requirePO('ProcessMonthlyResults/PODelivery');
var TipGrid = requirePO('TipGrid');
var em = requirePO('Modals/Error');
var t = requireHelper('CommonTests');
var sql = requireHelper('SQLTools');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-097';
test.requirements = 'SM-REQ-310';
test.description = 'The Application shall count pieces/lots as QtyLate by multiplying Late quantity with Scale Factor of reception day if rate method is Scale.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var sQuery = 'SELECT R.SUPPLIER AS SUPPLIER, TO_CHAR(R.DATE_REC, \'MM\') AS "MONTH", TO_CHAR(R.DATE_REC, \'YYYY\') AS "YEAR" FROM RI_RECORD R INNER JOIN G_VENDOR G ON R.SUPPLIER = G.V_NUMBER AND G.BUSINESS_UNIT = R.BUSINESS_UNIT INNER JOIN SR_SETUP S ON S.SR_CATEGORY = G.SR_CATEGORY AND S.BUSINESS_UNIT = R.BUSINESS_UNIT INNER JOIN PO_DELIVERY P ON R.PO_NUMBER = P.PO_NUMBER AND R.BUSINESS_UNIT = P.BUSINESS_UNIT WHERE R.DATE_REC IS NOT NULL AND G.PARENT_V_NUMBER IS NULL AND S.PO_WINDOW_OR_SCALE = \'Scale\' AND P.DAYS_LATE > 0 AND R.BUSINESS_UNIT = \'' + businessUnit + '\'';

        sql.query(sQuery).then(function (result) {
            since('No usable data returned from SQL query.').expect(result.length > 0).toBe(true);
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
            console.log('Randomly Chosen Input For Rate Method Scale: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });
        go.to(processMonthlyResults);
    });

    it('Should calculate multiply quantity late by scale factor', function () {
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        since('An error message displayed when there should\'t be one.').expect(em.scope.isPresent()).toBe(false);
        go.to(poDelivery);

        test.qtyTotal = 0;
        var scaleFactor = new TipGrid(poDelivery.scaleFactorGrid);

        var tipGrid = new TipGrid(poDelivery.poDeliveryGrid);
        scaleFactor.mapGrid().then(function(scaleData) {
            tipGrid.mapColumns(["Quantity Late", "Days Late"]).then(function (rows) {
                since('The PO Delivery grid was empty, but should contain data.').expect(rows.length > 0).toBe(true);
                rows.forEach(function (row) {
                    var daysLate = parseInt(row["Days Late"]);
                    var highIndex = -1;
                    scaleData.forEach(function(scaleRow, index) {
                        let currentDay = parseInt(scaleRow["Days (Early/Late)"]);
                        if (daysLate >= currentDay) {
                            highIndex = index;
                        }
                    });
                    test.qtyTotal += ((parseFloat(row["Quantity Late"])*100) * (parseFloat(scaleData[highIndex]["Scale Factor"])*100))/100;
                });
            }).then(function () {
                console.log('test.qtyTotal: ', test.qtyTotal);
                since('Calculated Late Quantity as #{expected}, but the Late Pieces field shows #{actual}.').expect(poDelivery.latePiecesField.getAttribute('value')).toEqual(test.qtyTotal.toString());
            });
        });
    });
});

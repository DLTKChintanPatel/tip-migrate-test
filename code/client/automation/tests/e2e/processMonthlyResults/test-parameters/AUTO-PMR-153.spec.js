'use strict';
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var poDelivery = requirePO('ProcessMonthlyResults/PODelivery');
var TipGrid = requirePO('TipGrid');
var t = requireHelper('CommonTests');
var sql = requireHelper('SQLTools');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-153';
test.requirements = 'SM-REQ-339';
test.description = 'The Application shall count quantity that is not received yet on all open POs from the supplier as PODueQty.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;
    test.field = {
        name: 'PO Outstanding Pieces Field',
        elem: poDelivery.outstandingPiecesField
    };
    test.poDueQty = 0.0000;
    // test.dbDueQty = 0.0000;

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var poQuery = 'SELECT R.SUPPLIER AS SUPPLIER, R.DATE_REC AS DATE_REC FROM RI_RECORD R INNER JOIN G_VENDOR G ON R.SUPPLIER = G.V_NUMBER AND G.BUSINESS_UNIT = R.BUSINESS_UNIT INNER JOIN RI_PO_LINE_ITEM RP ON RP.SUPPLIER = R.SUPPLIER AND RP.BUSINESS_UNIT = R.BUSINESS_UNIT AND R.PO_NUMBER = RP.PO_NUMBER INNER JOIN PO_DELIVERY P ON P.PO_NUMBER = RP.PO_NUMBER AND P.BUSINESS_UNIT = R.BUSINESS_UNIT WHERE R.DATE_REC IS NOT NULL AND G.PARENT_V_NUMBER IS NULL AND P.QTY_RECEIVED < P.QTY_ORDERED AND R.BUSINESS_UNIT = \'' + businessUnit + '\'';
        sql.query(poQuery).then(function (result) {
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
                month: ((result[num]['DATE_REC'].getMonth()) + 1),
                year: (result[num]['DATE_REC'].getFullYear())
            };
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
            // var subQuery = 'SELECT P.QTY_ORDERED AS "ORDERED", P.QTY_RECEIVED AS "RECEIVED" FROM PO_DELIVERY P INNER JOIN RI_RECORD R ON R.PO_NUMBER = P.PO_NUMBER AND R.BUSINESS_UNIT = P.BUSINESS_UNIT WHERE R.SUPPLIER = \'' + result[num]['SUPPLIER'] + '\' AND R.BUSINESS_UNIT = \'' + businessUnit + '\'';
            // sql.query(subQuery).then(function(subResult) {
            //     subResult.forEach(function(row) {
            //         test.dbDueQty += (parseFloat(row["ORDERED"]) - parseFloat(row["RECEIVED"]));
            //     });
            // });
        });
    });

    it('Should sum the Quantity Outstanding column to populate the Outstanding Pieces field', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(test.input);
            processMonthlyResults.calculateButton.click();
            processMonthlyResults.poDeliveryTab.click();
            t.containsNumber(test.field);
        });

        var poGrid = new TipGrid(poDelivery.poDeliveryGrid);
        poGrid.mapColumns(["Quantity Outstanding"]).then(function(rows) {
            rows.forEach(function(row) {
                test.poDueQty += parseFloat(row["Quantity Outstanding"]);
            });
            // console.log('Sum of Quantity Outstanding column: ', test.poDueQty);
            test.field.elem.getAttribute('value').then(function(value) {
                since('Outstanding Pieces field has value of #{actual}, but it should be #{expected}').expect(parseFloat(value)).toBe(test.poDueQty);
                // console.log('Outstanding Pieces field: ' + value);
                // console.log('Outstanding Pieces total from grid: ' + test.poDueQty);
                // console.log('Outstanding Pieces total for whole supplier: ' + test.dbDueQty);
            });            
        });
    });
});

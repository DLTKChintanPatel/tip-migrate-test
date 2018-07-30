'use strict';
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var poDelivery = requirePO('ProcessMonthlyResults/PODelivery');
var TipGrid = requirePO('TipGrid');
var t = requireHelper('CommonTests');
var sql = requireHelper('SQLTools');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-152';
test.requirements = 'SM-REQ-338';
test.description = 'The Application shall calculate Purchase Order rating using following formula: Rating = ((PODueQty - OnTimeReceivedOty)/PODueQty) * 100';
/* Full description is actually:
The Application shall calculate Purchase Order rating using following formula:
TotalReceivedQty = (ReceivedQty - ReinspectQty)
OnTimeReceivedOty = (TotalReceivedQty - (EarlyQty + LateQty))
OutstandingQty = PODueQty - TotalReceivedQty
Rating = ((PODueQty - OnTimeReceivedOty)/PODueQty) * 100
*/

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;
    test.field = {
        name: 'PO Ordered Pieces Field',
        elem: poDelivery.orderedPiecesField
    };

    test.receivedQty = 0;
    test.reinspectQty = 0;
    test.earlyQty = 0;
    test.lateQty = 0;
    test.poDueQty = 0;
    test.totalReceivedQty = test.receivedQty - test.reinspectQty;
    test.onTimeReceivedQty = (test.totalReceivedQty - (test.earlyQty + test.lateQty));
    test.outstandingQty = test.poDueQty - test.totalReceivedQty;
    test.rating = ((test.poDueQty - test.onTimeReceivedQty)/test.poDueQty) * 100;

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var poQuery = 'SELECT R.SUPPLIER AS SUPPLIER, R.DATE_REC AS DATE_REC FROM RI_RECORD R INNER JOIN G_VENDOR G ON R.SUPPLIER = G.V_NUMBER AND G.BUSINESS_UNIT = R.BUSINESS_UNIT INNER JOIN RI_PO_LINE_ITEM RP ON RP.SUPPLIER = R.SUPPLIER AND RP.BUSINESS_UNIT = R.BUSINESS_UNIT AND R.PO_NUMBER = RP.PO_NUMBER INNER JOIN PO_DELIVERY P ON P.PO_NUMBER = RP.PO_NUMBER AND P.BUSINESS_UNIT = R.BUSINESS_UNIT WHERE R.DATE_REC IS NOT NULL AND G.PARENT_V_NUMBER IS NULL AND P.QTY_ORDERED > 0 AND R.BUSINESS_UNIT = \'' + businessUnit + '\'';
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

            var reinspectQuery = '';
            sql.query(reinspectQuery).then(function(reResult) {
                reResult.forEach(function(row) {
                    test.reinspectQty += parseFloat(row["QTY_ORDERED"]); //Or would this be QTY_RECEIVED? You can't reinspect something that hasn't arrived, right?
                })
            });
        });
    });

    it('Should use the designated formula to calculate the PO Line Rating', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(test.input);
            processMonthlyResults.calculateButton.click();
            processMonthlyResults.poDeliveryTab.click();
            t.containsNumber(test.field);
        });

        poDelivery.earlyPiecesField.getAttribute('value').then(function(value) {
            test.earlyQty = parseFloat(value);
        });
        poDelivery.latePiecesField.getAttribute('value').then(function(value) {
            test.lateQty = parseFloat(value);
        });
        poDelivery.outstandingPiecesField.getAttribute('value').then(function(value) {
            test.poDueQty = parseFloat(value);
        });
        poDelivery.earlyPiecesField.getAttribute('value').then(function(value) {
            test.earlyQty = parseFloat(value);
        });

        var poGrid = new TipGrid(poDelivery.poDeliveryGrid);
        poGrid.mapColumns(["Quantity Received"]).then(function(rows) {
            var sum = 0;
            // for(var i=0; i<rows.length; i++) {
            // 	sum += parseInt(rows[i]["Quantity Ordered"]);
            // }
            rows.forEach(function(row) {
                test.receivedQty += parseInt(row["Quantity Received"]);
            });
            console.log('Sum of Quantity Received column: ', sum);

            
        });
    });
});

'use strict';
var path = require('./path.js');
var since = require('jasmine2-custom-message');
var TipGrid = require(path.pos + 'TipGrid.js');
var sideMenu = require(path.pos + 'SideMenu.js')
var loginPage = require(path.pos + 'LoginPage.js');
var processMonthlyResults = require(path.pos + 'ProcessMonthlyResults.js');
var receivingQuality = require(path.pos + 'ProcessMonthlyResults/ReceivingQuality.js');
var sql = require(path.tools + 'SQLTools.js');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-103';
test.requirements = 'SM-REQ-1852';
test.description = 'The Application shall count the total number of pieces and lots rejected for the reporting period.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var chance = new Chance();
        var recordQuery = 'SELECT r.supplier AS SUPPLIER, r.date_rec AS DATE_REC FROM ri_record r INNER JOIN g_vendor g ON r.supplier = g.v_number WHERE r.qty_rejected > 0 AND r.lot_qty > 0 AND r.date_rec IS NOT NULL AND g.parent_v_number IS NULL AND g.business_unit = \'' + businessUnit + '\' AND r.business_unit = \'' + businessUnit + '\'';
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
                month: ((result[num]['DATE_REC'].getMonth()) + 1),
                year: (result[num]['DATE_REC'].getFullYear())
            };

            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
        });
    });


    it('Should count the number of pieces rejected for the reporting period', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
        });

        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        processMonthlyResults.receivingQualityTab.click();
        test.rejectedPieces = 0;
        test.rejectedLots = 0;

        var tipGrid = new TipGrid(receivingQuality.receivingQualityGrid);
        tipGrid.mapColumns(["Quantity Rejected"]).then(function (rows) {
            since('The Receiving Quality grid was empty, but should contain data.').expect(rows.length > 0).toBe(true);
            rows.forEach(function (row) {
                test.rejectedPieces += parseInt(row["Quantity Rejected"]);
                if (parseInt(row["Quantity Rejected"]) > 0) {
                    test.rejectedLots++;
                }
            });
        }).then(function () {
            since('Calculated Rejected Pieces as #{expected}, but the Rejected Pieces field shows #{actual}.').expect(receivingQuality.rejectedPiecesField.getAttribute('value')).toEqual(test.rejectedPieces.toString());
        });
    });

    it('Should count the number of lots rejected for the reporting period', function () {
        since('Calculated Rejected Lots as #{expected}, but the Rejected Lots field shows #{actual}.').expect(receivingQuality.rejectedLotsField.getAttribute('value')).toEqual(test.rejectedLots.toString());
    });
});

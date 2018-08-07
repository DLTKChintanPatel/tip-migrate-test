'use strict';
var TipGrid = requirePO('TipGrid');
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var receivingDelivery = requirePO('ProcessMonthlyResults/ReceivingDelivery');
var poDelivery = requirePO('ProcessMonthlyResults/PODelivery');
var nonconformance = requirePO('ProcessMonthlyResults/Nonconformance');
var oneMonth = requirePO('ProcessMonthlyResults/OneMonth');
var threeMonth = requirePO('ProcessMonthlyResults/ThreeMonth');
var sixMonth = requirePO('ProcessMonthlyResults/SixMonth');
var twelveMonth = requirePO('ProcessMonthlyResults/TwelveMonth');
var supplierMaster = requirePO('SupplierMaster');
var smQuery = requirePO('SupplierMaster/Query');
var smCurrentRating = requirePO('SupplierMaster/CurrentRating');
var smGeneral = requirePO('SupplierMaster/General');
var sql = requireHelper('SQLTools');
var t = requireHelper('CommonTests');
var c = requireHelper('CommonTools');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-035';
test.requirements = 'SM-REQ-277';
test.description = 'The Application shall update the Supplier Master current rating tab with all pertinent rating information when the "current" (latest) month ratings are updated.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;
    //Change the date_rec > statement in the query using these two values depending on what the requirements actually mean:
    var firstOfThisMonth = 'trunc(sysdate,\'MM\')';
    var firstOfLastMonth = 'last_day(add_months(trunc(sysdate,\'MM\'),-2))+1';
    //There is a third possibility for requirements meaning: It could mean the last month with a date_rec, 
    //so I might just need to query for g.v_last_rec and use that date when calculating the rating on the PMR screen.

    beforeAll(function () {
        var chance = new Chance();
        var recordQuery = 'SELECT R.SUPPLIER AS SUPPLIER, R.DATE_REC AS DATE_REC FROM RI_RECORD R INNER JOIN G_VENDOR G ON R.SUPPLIER = G.V_NUMBER AND G.BUSINESS_UNIT = R.BUSINESS_UNIT WHERE R.DATE_REC > ' + firstOfLastMonth + ' AND G.PARENT_V_NUMBER IS NULL AND R.BUSINESS_UNIT = \'' + businessUnit + '\'';
        // var failQuery = 'select * from ri_record where date_rec > sysdate';
        sql.query(recordQuery).then(function (result) {
            since('No usable data returned from SQL query.').expect(result.length > 0).toBe(true);
            console.log('Size of returned results: ' + result.length);
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            // console.log('num: ', num);
            test.input = {
                processBy: 'bySupplierRadio',
                supplierId: result[num]['SUPPLIER'],
                // supplierId: supplierId,
                month: ((result[num]['DATE_REC'].getMonth()) + 1),
                year: (result[num]['DATE_REC'].getFullYear())
            };
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });

        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
        go.to(processMonthlyResults);
    });


    //Easy way: Calculate on PMR, grab rating. Check Current Rating tab: Ratings should be same.
    it('Should have the same rating on Process Monthly Results screen as it does on Current Rating tab of Supplier Master', function () {
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        go.to(receivingDelivery);
        receivingDelivery.receivingActivityField.getAttribute('value').then(function(value) { test.riActivity = value; });
        go.to(poDelivery);
        poDelivery.purchasingActivityField.getAttribute('value').then(function(value) { test.poActivity = value; });
        go.to(nonconformance);
        nonconformance.nonconformanceActivityField.getAttribute('value').then(function(value) { test.ncActivity = value; });

        go.to(oneMonth);
        oneMonth.qualityOneMonthField.getAttribute('value').then(function(value) { test.qOneMonth = value; });
        oneMonth.deliveryOneMonthField.getAttribute('value').then(function(value) { test.dOneMonth = value; });
        oneMonth.overallOneMonthField.getAttribute('value').then(function(value) { test.oOneMonth = value; });
        go.to(threeMonth);
        threeMonth.qualityThreeMonthField.getAttribute('value').then(function(value) { test.qThreeMonth = value; });
        threeMonth.deliveryThreeMonthField.getAttribute('value').then(function(value) { test.dThreeMonth = value; });
        threeMonth.overallThreeMonthField.getAttribute('value').then(function(value) { test.oThreeMonth = value; });
        go.to(sixMonth);
        sixMonth.qualitySixMonthField.getAttribute('value').then(function(value) { test.qSixMonth = value; });
        sixMonth.deliverySixMonthField.getAttribute('value').then(function(value) { test.dSixMonth = value; });
        sixMonth.overallSixMonthField.getAttribute('value').then(function(value) { test.oSixMonth = value; });
        go.to(twelveMonth);
        twelveMonth.qualityTwelveMonthField.getAttribute('value').then(function(value) { test.qTwelveMonth = value; });
        twelveMonth.deliveryTwelveMonthField.getAttribute('value').then(function(value) { test.dTwelveMonth = value; });
        twelveMonth.overallTwelveMonthField.getAttribute('value').then(function(value) { test.oTwelveMonth = value; });

        go.to(smQuery)
        // browser.wait(supplierMaster.scope.isPresent(), 15000);
        .then(function() {
            var supplierList = new TipGrid(smQuery.supplierMasterGrid);
            supplierList.selectRow({
                'Supplier': test.input.supplierId
            });
                go.to(smCurrentRating);
                // .then(function() {
                    expect(smCurrentRating.businessUnitField.getAttribute('value')).toBe("failure");
                    expect(smCurrentRating.businessUnitField.getAttribute('value')).toEqual(businessUnit);
                    expect(smCurrentRating.riActivityField.getAttribute('value')).toEqual(test.riActivity);
                    expect(smCurrentRating.monthField.getAttribute('value')).toEqual(test.input.month.toString());
                    expect(smCurrentRating.yearField.getAttribute('value')).toEqual(test.input.year.toString());
                    expect(smCurrentRating.poActivityField.getAttribute('value')).toEqual(test.poActivity);
                    expect(smCurrentRating.ncActivityField.getAttribute('value')).toEqual(test.ncActivity);
                    expect(smCurrentRating.overallOneMonthField.getAttribute('value')).toEqual(test.oOneMonth);
                    expect(smCurrentRating.deliveryOneMonthField.getAttribute('value')).toEqual(test.dOneMonth);
                    expect(smCurrentRating.qualityOneMonthField.getAttribute('value')).toEqual(test.qOneMonth);
                    expect(smCurrentRating.overallThreeMonthField.getAttribute('value')).toEqual(test.oThreeMonth);
                    expect(smCurrentRating.deliveryThreeMonthField.getAttribute('value')).toEqual(test.dThreeMonth);
                    expect(smCurrentRating.qualityThreeMonthField.getAttribute('value')).toEqual(test.qThreeMonth);
                    expect(smCurrentRating.overallSixMonthField.getAttribute('value')).toEqual(test.oSixMonth);
                    expect(smCurrentRating.deliverySixMonthField.getAttribute('value')).toEqual(test.dSixMonth);
                    expect(smCurrentRating.qualitySixMonthField.getAttribute('value')).toEqual(test.qSixMonth);
                    expect(smCurrentRating.overallTwelveMonthField.getAttribute('value')).toEqual(test.oTwelveMonth);
                    expect(smCurrentRating.deliveryTwelveMonthField.getAttribute('value')).toEqual(test.dTwelveMonth);
                    expect(smCurrentRating.qualityTwelveMonthField.getAttribute('value')).toEqual(test.qTwelveMonth);
                // });
            });
    });
});

'use strict';
var TipGrid = requirePO('TipGrid');
var smQuery = requirePO('SupplierMaster/Query');
var smCurrentRating = requirePO('SupplierMaster/CurrentRating');
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var qualitative = requirePO('ProcessMonthlyResults/Qualitative');
var sql = requireHelper('SQLTools');
var c = requireHelper('CommonTools');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-208';
test.requirements = 'SM-REQ-382';
test.description = 'The application shall populate the process monthly results qualitative analysis tab with all the Supplier Master user defined QMI data for each supplier being rated for the period.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    var businessUnit = browser.params.businessUnit;
    // Instantiate Chance so it can be used
    var chance = new Chance();
    var test = this;
    test.input = {};
    test.expected = [];
    test.rating = 0;

    var date = new Date();
    var currentMonth = (date.getMonth() + 1).toString();
    var currentYear = date.getFullYear().toString();

    beforeAll(function () {
        //Get list of non-child supplier + non-N/A site code combos from QIC table
        var supplierQuery = 'select q.supplier_number as "SUPPLIER", q.site_code as "SITE CODE" from sr_vendor_rate_qic q inner join g_vendor g on g.v_number = q.supplier_number and g.business_unit = q.business_unit where g.parent_v_number is null and q.site_code is not null and q.site_code <> \'N/A\' and q.business_unit = \'' + businessUnit + '\'';
        sql.query(supplierQuery).then(function (supplierResult) {
            since('No usable data returned from SQL query.').expect(supplierResult.length > 0).toBe(true);
            console.log('Size of returned supplierResults: ' + supplierResult.length);
            var num = chance.integer({
                min: 0,
                max: supplierResult.length - 1
            });
            console.log('num: ', num);
            test.input = {
                processBy: 'bySupplierRadio',
                supplierId: supplierResult[num]['SUPPLIER'],
                siteCode: supplierResult[num]['SITE CODE']
            };

            //Get most recently calculated ratings for the chosen supplier and site code from above
            var qicQuery = 'select r_yr as "YEAR", r_mnt as "MONTH", qic_code as "QIC Code", qic_weight as "Weight", qic_rank as "Rank" from sr_vendor_rate_qic where business_unit = \'' + businessUnit + '\' and supplier_number = \'' + test.input.supplierId + '\' and site_code = \'' + test.input.siteCode + '\' order by r_yr desc, r_mnt desc';
            sql.query(qicQuery).then(function (qicResults) {
                // c.cleanseQueryData(ratingsResults);
                test.input.month = qicResults[0]["MONTH"];
                test.input.year = qicResults[0]["YEAR"];
                // vendors.filter(function(vendor){ return vendor.Name === "Magenic" });
                qicResults.forEach(function(result) {
                    if(result["YEAR"] === test.input.year && result["MONTH"] === test.input.month) {
                        let score = (((parseFloat(result["Weight"])*10) * (parseFloat(result["Rank"])*10)) / 10000);
                        test.rating += score;
                        var obj = {
                            "QIC Code": result["QIC Code"],
                            "Weight": result["Weight"],
                            "Rank": result["Rank"],
                            "Score": score.toString()
                        }
                        test.expected.push(obj);
                    }
                });
                // test.expected = qicResults.filter(function(result){ return result["YEAR"] === test.input.year && result["MONTH"] === test.input.month; });
                console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
                // test.expected.forEach(function(obj) {
                //     delete obj["YEAR"];
                //     delete obj["MONTH"];
                //     let score = (((parseFloat(obj["Weight"])*10) * (parseFloat(obj["Rank"])*10)) / 10000);
                //     console.log('score: ', score);
                //     test.rating += score;
                //     obj["Score"] = score.toString();
                // });
                console.log('test.expected: ', test.expected);
            });
        });
        
        console.log('test.rating: ', test.rating);

        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
        go.to(processMonthlyResults);
    });
    
    it('should display user defined QMI data on the Qualitative tab', function () {
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        go.to(qualitative);

        qualitative.getTable()
        .then(function(table) {
            console.log('table: ', table);
            expect(table).toBe(test.expected);
        });

        expect(qualitative.qualitativeRatingField.getAttribute('value')).toBe(test.rating.toString());

        // expect(1).toBe(2);
    });
});

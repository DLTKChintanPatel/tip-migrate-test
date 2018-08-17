var TipGrid = requirePO('TipGrid');
var vmQuery = requirePO('ViewMonthlyResults/Query');
var vmSupplierList = requirePO('ViewMonthlyResults/SupplierList');
var vmBySupplier = requirePO('ViewMonthlyResults/BySupplier');
var sql = requireHelper('SQLTools');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-238';
test.requirements = 'SM-REQ-441';
test.description = 'The Application shall allow internal user to select Supplier from the grid.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    var businessUnit = browser.params.businessUnit;
    var chance = new Chance();

    test.siteCodes = [];

    beforeAll(function () {
        var supplierQuery = 'select unique s.v_number as "SUPPLIER" from sr_vendor_rate s inner join g_vendor g on g.v_number = s.v_number and g.business_unit = s.business_unit where g.parent_v_number is null and s.site_code is not null and s.site_code <> \'N/A\' and s.business_unit = \'' + businessUnit + '\' and s.r_yr is not null and s.r_mnt is not null';
        sql.query(supplierQuery).then(function (supplierResult) {
            since('No usable data returned from SQL query.').expect(supplierResult.length > 0).toBe(true);
            console.log('Size of returned supplierResults: ' + supplierResult.length);
            var num = chance.integer({
                min: 0,
                max: supplierResult.length - 1
            });
            console.log('num: ', num);
            test.input = {
                supplierId: supplierResult[num]['SUPPLIER']
            };
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));

            var siteCodeQuery = 'select unique s.site_code as "SITE CODE" from sr_vendor_rate s where s.v_number = \'' + test.input.supplierId + '\' and s.site_code is not null and s.site_code <> \'N/A\' and s.business_unit = \'ORA\'';
            sql.query(siteCodeQuery).then(function(siteCodeResults) {
                siteCodeResults.forEach(function(result) {
                    test.siteCodes.push(result["SITE CODE"]);
                });
            });
        });

        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
        go.to(vmQuery);
    });

    it('should be able to select a supplier from the grid', function () {
        vmQuery.supplierIdField.click().clear().sendKeys(test.input.supplierId);
        vmQuery.okButton.click();
        var randomIndex = test.siteCodes.length > 1 ? chance.integer({min: 0, max: test.siteCodes.length-1}) : 0;
        var supplierList = new TipGrid(vmSupplierList.supplierListGrid);
        supplierList.selectRow({ "Supplier": test.input.supplierId, "Site Code": test.siteCodes[randomIndex]});
        since('The By Supplier tab did not load after selecting a supplier from the grid.').expect(vmBySupplier.scope.isPresent()).toBe(true);
        var scorecardGrid = new TipGrid(vmBySupplier.bySupplierGrid);
        var count = 0;
        scorecardGrid.mapColumns(["Supplier"]).then(function(rows) {
            rows.forEach(function(row) {
                count = row["Supplier"] === test.input.supplierId ? count : count + 1;
            });
        }).then(function() {
            since('The grid contained suppliers other than the selected one: ' + test.input.supplierId).expect(count === 0).toBe(true);
        });
    });
});

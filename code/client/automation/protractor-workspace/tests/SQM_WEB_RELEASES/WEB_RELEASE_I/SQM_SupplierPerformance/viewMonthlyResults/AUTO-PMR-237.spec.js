var TipGrid = requirePO('TipGrid');
var vm = requirePO('ViewMonthlyResults');
var vmQuery = requirePO('ViewMonthlyResults/Query');
var vmSupplierList = requirePO('ViewMonthlyResults/SupplierList');
var sql = requireHelper('SQLTools');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-237';
test.requirements = 'SM-REQ-440';
test.description = 'The Application shall display query result in the Grid View.';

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

            var siteCodeQuery = 'select unique s.site_code as "SITE CODE" from sr_vendor_rate s where s.v_number = \'' + test.input.supplierId + '\' and s.business_unit = \'ORA\'';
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

    it('should display supplier query results in a grid', function () {
        vmQuery.supplierIdField.click().clear().sendKeys(test.input.supplierId);
        vmQuery.okButton.click();
        since(vmSupplierList.name + ' did not display as expected after searching for supplier ' + test.input.supplierId).expect(vmSupplierList.scope.isPresent()).toBe(true);
        since('Supplier List grid did not display as expected after searching for supplier ' + test.input.supplierId).expect(vmSupplierList.supplierListGrid.isPresent()).toBe(true);
        since('Supplier ID Field should be "#{expected}", but is showing "#{actual}".').expect(vm.supplierIdField.getAttribute('value')).toBe(test.input.supplierId);
        var supplierList = new TipGrid(vmSupplierList.supplierListGrid);

        supplierList.mapColumns(["Supplier","Site Code"]).then(function(rows) {
            rows.forEach(function(row) {
                since('All Supplier IDs should be "#{expected}", but one of them was "#{actual}"').expect(row["Supplier"]).toBe(test.input.supplierId);
                since('Unexpected site code "' + row["Site Code"] + '" found in the grid.').expect(test.siteCodes.includes(row["Site Code"])).toBe(true);
            });
        });
    });
});

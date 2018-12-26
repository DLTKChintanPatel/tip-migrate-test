var vmQuery = requirePO('ViewMonthlyResults/Query');
var vmSupplierList = requirePO('ViewMonthlyResults/SupplierList');
var sql = requireHelper('SQLTools');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-235';
test.requirements = 'SM-REQ-438';
test.description = 'The Application shall allow internal user to query the monthly results.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    var businessUnit = browser.params.businessUnit;
    var chance = new Chance();

    beforeAll(function () {
        var supplierQuery = 'select unique g.v_number as "SUPPLIER" from g_vendor g where g.parent_v_number is null and g.v_number is not null and g.business_unit = \'' + businessUnit + '\'';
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
        });

        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
        go.to(vmQuery);
    });

    it('should allow the user to query for a supplier on the View Monthly Results screen', function () {
        since('There is no Supplier ID Field to type a supplier name into.').expect(vmQuery.supplierIdField.isPresent()).toBe(true);
        since('There is no OK button to initiate the search.').expect(vmQuery.okButton.isPresent()).toBe(true);
        vmQuery.supplierIdField.click().clear().sendKeys(test.input.supplierId);
        since('Supplier ID Field: #{message}').expect(vmQuery.supplierIdField.getAttribute('value')).toBe(test.input.supplierId);
        vmQuery.okButton.click();
        since(vmSupplierList.name + ' did not display as expected after searching for supplier ' + test.input.supplierId).expect(vmSupplierList.scope.isPresent()).toBe(true);
    });
});

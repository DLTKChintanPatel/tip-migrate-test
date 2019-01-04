'use strict';
var TipGrid = requirePO('TipGrid');
var list = requirePO('SupplierCategory/List');
var general = requirePO('SupplierCategory/General');
var sql = requireHelper('SQLTools');
var t = requireHelper('CommonTests');
var c = requireHelper('CommonTools');
var Chance = require('chance');
var test = this;
test.id = 'AUTO-PMR-021';
test.requirements = 'SM-REQ-1120';
test.description = 'The Application shall allow internal user to use calendar months when processing blended ratings for 1,3,6,12 month periods.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        var chance = new Chance();
        var scQuery = 'select s.sr_category as "CATEGORY", s.calc_active_or_cal as "MONTH_SETTING" from sr_setup s where s.calc_active_or_cal <> \'C\' and s.business_unit = \'' + businessUnit + '\'';
        sql.query(scQuery).then(function (result) {
            since('No usable data returned from SQL query.').expect(result.length > 0).toBe(true);
            console.log('Size of returned results: ' + result.length);
            console.log('Sample line from DB: ' + JSON.stringify(result[0]));
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.supplierCategory = result[num]['CATEGORY'];
            console.log('test.supplierCategory: ', test.supplierCategory);
            test.active_or_cal = result[num]['MONTH_SETTING'];
            console.log('test.active_or_cal: ', test.active_or_cal);
        });

        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
        go.to(list).then(function() {
            browser.wait(list.scope.isPresent(), 5000);
            var srCategoryList = new TipGrid(list.supplierCategoryGrid);
            srCategoryList.selectRow({
                'SR Category': test.supplierCategory
            });
        });
    });


    it('Should allow the user to use Calendar months for Blended Ratings', function () {
        since('Did not start the test on the General tab of Supplier Category as expected.').expect(general.scope.isPresent()).toBe(true);
        var field = {
            name: "Active or Calendar Months Dropdown",
            elem: general.monthsDropdown
        }
        t.validateDropdown(field, "Active");
        field.elem.click();
        c.selectFromDropdown(field.elem, "Calendar");
        t.validateDropdown(field,"Calendar");
    });
});

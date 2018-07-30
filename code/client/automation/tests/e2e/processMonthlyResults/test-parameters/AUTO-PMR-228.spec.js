'use strict';
var TipGrid = requirePO('TipGrid');
var sql = requireHelper('SQLTools');
var Chance = require('chance');
var supplierCategory = requirePO('SupplierCategory');
var list = requirePO('SupplierCategory/List');
var data = require('./AUTO-PMR-228.data.js');
var test = this;
test.id = 'AUTO-PMR-228';
test.requirements = 'SM-REQ-141';
test.description = 'The Application shall display Total for Quality Settings, Delivery Setting and Overall Settings.';

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;
    var chance = new Chance();
    test.supplierCategory = 'DEFAULT';

    beforeAll(function () {
        var vendorQuery = 'select unique g.sr_category as CATEGORY from g_vendor g where g.v_number is not null and g.BUSINESS_UNIT = \'' + businessUnit + '\'';
        sql.query(vendorQuery).then(function (result) {
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            test.supplierCategory = result[num]['CATEGORY'];
            console.log('Randomly Chosen Supplier Category: ' + JSON.stringify(test.supplierCategory));
            // console.log('Input used: ' + JSON.stringify(result[num]));    
        });
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(topMenu.settingsCog), 15000, 'Element taking too long to appear in the DOM').then(function () {
            topMenu.select('supplierCategoryLink');
            browser.wait(supplierCategory.scope.isPresent(), 5000);
            var srCategoryList = new TipGrid(list.supplierCategoryGrid);
            srCategoryList.selectRow({
                'SR Category': test.supplierCategory
            });
            supplierCategory.blendedRatingTab.click();
        });
    });

    using(data, function (section) {
        it('Should display the total of the fields in the ' + section.name + ' section of a Supplier Category\'s Blended Rating settings.', function () {
            section.total.getAttribute('value').then(function (oldTotal) {
                var sum = 0;
                using(section.fields, function (field) {
                    var num = chance.integer({
                        min: 0,
                        max: 100
                    });
                    field.elem.click().clear().sendKeys(num);
                    sum += num;
                });
                section.total.getAttribute('value').then(function(newTotal) {
                    since('The new ' + section.name + ' total is the same as the old total: #{actual}').expect(newTotal).not.toBe(oldTotal);
                    since('The new ' + section.name + ' total is #{actual} instead of #{expected}').expect(parseInt(newTotal)).toBe(sum);
                });
            });
        });
    });
});

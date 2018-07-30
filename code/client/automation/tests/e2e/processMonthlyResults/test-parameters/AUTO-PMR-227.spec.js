'use strict';
var TipGrid = requirePO('TipGrid');
var sql = requireHelper('SQLTools');
var Chance = require('chance');
var supplierCategory = requirePO('SupplierCategory');
var list = requirePO('SupplierCategory/List');
var data = require('./AUTO-PMR-227.data.js');
var test = this;
test.id = 'AUTO-PMR-227';
test.requirements = 'SM-REQ-140';
test.description = 'The Application shall allow internal user to update the Quality Settings, Delivery Settings and Overall Setings.';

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
        it('Should allow the user to update a Supplier Category\'s ' + section.name, function () {
            using(section.fields, function (field) {
                field.elem.getAttribute('value').then(function (oldValue) {
                    // console.log(field.name + '\'s oldValue: ', oldValue);
                    field.elem.click().clear();
                    field.elem.getAttribute('value').then(function(clearValue) {
                        since('After clearing the ' + field.name + ', the old value remained.').expect(clearValue).not.toBe(oldValue);
                        since('After clearing the ' + field.name + ', it does not contain an empty string.').expect(clearValue).toBe('');
                        var num = chance.integer({
                            min: 0,
                            max: 100
                        });
                        if (num === parseInt(oldValue)) {
                            num++;
                        }
                        field.elem.click().clear().sendKeys(num);
                        // console.log(field.name + '\'s new value: ' + num);
                        field.elem.getAttribute('value').then(function(newValue) {
                            since(field.name + ' contains #{actual} instead of the newly entered value of #{expected}').expect(newValue).toBe(num.toString());
                            since(field.name + ' contains the same value it did before attempting to update it: #{actual}').expect(newValue).not.toBe(oldValue);
                        });
                    });
                });
            });
        });
    });
});

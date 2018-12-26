'use strict';
var TipGrid = requirePO('TipGrid');
var sql = requireHelper('SQLTools');
var Chance = require('chance');
var list = requirePO('SupplierCategory/List');
var blendedRating = requirePO('SupplierCategory/BlendedRating');
var t = requireHelper('CommonTests');
var test = this;
test.id = 'AUTO-PMR-220';
test.requirements = 'SM-REQ-1453';
test.description = 'The Application shall provide a "DPMO  Weight" row that will be available to blend.';
//NOTE: DPMO was deferred so I cannot test this on the Process Monthly results screen, 
//but the field is on the Supplier Category Blended Rating tab, so I can still make sure it is editable and saveable.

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

        go.to(list).then(function() {
            browser.wait(list.scope.isPresent(), 5000);
            var srCategoryList = new TipGrid(list.supplierCategoryGrid);
            srCategoryList.selectRow({
                'SR Category': test.supplierCategory
            });
            go.to(blendedRating);
        });
    });

    it('Should allow the user to update a Supplier Category\'s DPMO Weight on the Blended Rating tab', function () {
        var qField = {
            name: 'Quality DPMO Weight',
            elem: blendedRating.qualityDpmoRatingWeightField
        };
        var oField = {
            name: 'Overall DPMO Weight',
            elem: blendedRating.overallDpmoRatingWeightField
        };
        
        since(qField.name + ' is not present.').expect(qField.elem.isPresent()).toBe(true);
        since(oField.name + ' is not present.').expect(oField.elem.isPresent()).toBe(true);
        t.containsNumber(qField);
        t.containsNumber(oField);

        var newQuality = chance.integer({min: 0, max: 98});
        var newOverall = 100 - newQuality;

        qField.elem.getAttribute('value').then(function(oldQuality) {
            newQuality = newQuality != oldQuality ? newQuality.toString() : (newQuality + 1).toString();
            qField.elem.click().clear().sendKeys(newQuality);
            qField.elem.getAttribute('value').then(function(currentQuality) {
                since('After typing in "#{expected}", the value in the ' + qField.name + 'field is actually "#{actual}".').expect(currentQuality).toBe(newQuality);
                since('The ' + qField.name + 'field still contains old value of "#{actual}" even after changing it..').expect(currentQuality).not.toBe(oldQuality);
            });
        });

        oField.elem.getAttribute('value').then(function(oldOverall) {
            newOverall = newOverall != oldOverall ? newOverall.toString() : (newOverall + 1).toString();
            oField.elem.click().clear().sendKeys(newOverall);
            oField.elem.getAttribute('value').then(function(currentOverall) {
                since('After typing in "#{expected}", the value in the ' + oField.name + 'field is actually "#{actual}".').expect(currentOverall).toBe(newOverall);
                since('The ' + oField.name + 'field still contains old value of "#{actual}" even after changing it..').expect(currentOverall).not.toBe(oldOverall);
            });
        });
    });
});

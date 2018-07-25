'use strict';
var path = require('./path.js');
var since = require('jasmine2-custom-message');
var TipGrid = require(path.pos + 'TipGrid.js');
var sideMenu = require(path.pos + 'SideMenu.js')
var topMenu = require(path.pos + 'TopMenu.js')
var loginPage = require(path.pos + 'LoginPage.js');
var sql = require(path.tools + 'SQLTools.js');
var em = require(path.pos + 'Modals/ErrorModal.js');
var Chance = require('chance');
var supplierCategory = require(path.pos + 'SupplierCategory.js');
var list = require(path.pos + 'SupplierCategory/List.js');
var general = require(path.pos + 'SupplierCategory/General.js');
var comments = require(path.pos + 'SupplierCategory/Comments.js');
var test = this;
test.id = 'AUTO-PMR-040';
test.requirements = 'SM-REQ-1124';
test.description = 'The Application shall allow internal user to define a period (in months) after which a Supplier would be considered Dormant.'

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        var chance = new Chance();
		var currentDate = new Date();
		//The '0' + and .slice(-2) is to add leading zeroes to everything and then cut it down to only the final two characters.
		var month = ('0' + (currentDate.getMonth() + 1)).slice(-2);
		var year = currentDate.getFullYear();

        var recordQuery = 'select s.sr_category as "CATEGORY",s.dormant_inactive_months as "DORMANT" from sr_setup s where s.dormant_inactive_months is not null and s.business_unit = \'' + businessUnit + '\'';
        sql.query(recordQuery).then(function (result) {
            console.log('Size of returned results: ' + result.length);
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.input = {
                supplierCategory: result[num]['CATEGORY'],
                oldDormant: result[num]['DORMANT'],
                newDormant: chance.integer({min: 1, max: 12})
            };
            console.log("type of oldDormant: " + typeof test.input.oldDormant);

            if(test.input.newDormant == parseInt(test.input.oldDormant)) {
                test.input.newDormant = test.input.newDormant + chance.integer({min: 1, max: 6});
            }
            
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });

        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
    });

    it('Should allow the user to type a new value into the dormant months field', function () {
        topMenu.select('supplierCategoryLink');
        browser.wait(supplierCategory.scope.isPresent(), 5000);
        var srCategoryList = new TipGrid(list.supplierCategoryGrid);
        srCategoryList.selectRow({
            'SR Category': test.input.supplierCategory
        });
        supplierCategory.generalTab.click();

        general.dormantAfterField.click().clear().sendKeys(test.input.newDormant);
        since('Value of Dormant Months field still equals old value after typing in new one: #{message}').expect(general.dormantAfterField.getAttribute('value')).not.toBe(test.input.oldDormant.toString());
        since('Value of Dormant Months field does not equal what user typed: #{message}').expect(general.dormantAfterField.getAttribute('value')).toBe(test.input.newDormant.toString());
    });
    
    it('Should successfully save the new value entered in the dormant months field', function() {
        supplierCategory.commentsTab.click();
        comments.saveButton.click();
        since('An error message displayed when attempting to save the new value in the dormant months field.').expect(em.scope.isPresent()).toBe(false);
        sideMenu.processMonthlyResultsLink.click();

        topMenu.select('supplierCategoryLink');
        browser.wait(supplierCategory.scope.isPresent(), 5000);
        var srCategoryList = new TipGrid(list.supplierCategoryGrid);
        srCategoryList.selectRow({
            'SR Category': test.input.supplierCategory
        });
        supplierCategory.generalTab.click();

        since('Returning to check Dormant Months field after saving shows incorrect value: #{message}').expect(general.dormantAfterField.getAttribute('value')).toBe(test.input.newDormant.toString());
    });

    afterAll(function() {
        //Reset dormant months field to original value:
        general.dormantAfterField.click().clear().sendKeys(test.input.oldDormant);
        supplierCategory.commentsTab.click();
        comments.saveButton.click();
    });
});

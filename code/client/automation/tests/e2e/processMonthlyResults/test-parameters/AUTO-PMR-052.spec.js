'use strict';
var sql = requireHelper('SQLTools');
var em = requirePO('Modals/ErrorModal');
var c = requireHelper('CommonTools');
var t = requireHelper('CommonTests');
var Chance = require('chance');
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var dataSet = require('./AUTO-PMR-052.data');
var test = this;
test.id = 'AUTO-PMR-052';
test.requirements = 'SM-REQ-1127';
test.description = 'The Application shall allow user to calculate calendar months rating.'

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;

    beforeAll(function () {
        var chance = new Chance();
        var srQuery = 'select s.sr_category as "CATEGORY", r.supplier as "SUPPLIER", r.date_rec as "DATE_REC" from sr_setup s inner join g_vendor g on g.sr_category = s.sr_category inner join ri_record r on r.supplier = g.v_number where r.date_rec is not null and g.parent_v_number is null and s.calc_active_or_cal = \'C\' and s.business_unit = \'' + businessUnit + '\' and g.business_unit = \'' + businessUnit + '\' and r.business_unit = \'' + businessUnit + '\'';
        sql.query(srQuery).then(function (srResult) {
            since('No usable data returned from SQL query to find a Supplier Category.').expect(srResult.length > 0).toBe(true);
            console.log('Size of returned results: ' + srResult.length);
            var srNum = chance.integer({
                min: 0,
                max: srResult.length - 1
            });
            console.log('srNum: ', srNum);
            test.input = {
                supplierCategory: srResult[srNum]['CATEGORY'],
                processBy: 'bySupplierRadio',
                supplierId: srResult[srNum]['SUPPLIER'],
                month: ((srResult[srNum]['DATE_REC'].getMonth()) + 1),
                year: (srResult[srNum]['DATE_REC'].getFullYear())
            };

            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
        });

        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
    });

    it('Should allow the user to calculate ratings for a supplier set to Calendar months', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
            processMonthlyResults.enterData(test.input);
            processMonthlyResults.calculateButton.click();
            since('An error message displayed when there should\'t be one.').expect(em.scope.isPresent()).toBe(false);
        });
    });

    using(dataSet, function (tab) {
        it('Should calculate calendar months rating for the ' + tab.pageObj.name + ' tab', function () {
            browser.getCurrentUrl().then(function (currentUrl) {
                if (currentUrl == tab.pageObj.url) {
                    //Do Nothing
                    console.log('Already on the ' + tab.pageObj.name + ' tab.');
                } else {
                    tab.link.click();
                }
            });

            since('The ' + tab.pageObj.name + ' tab did not load.').expect(tab.pageObj.scope.isPresent()).toBe(true);

            using(tab.fields, function (field) {
                t.containsNumber(field);
            });
        });
    });
});

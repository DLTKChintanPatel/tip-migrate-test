'use strict';
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var sql = requireHelper('SQLTools');
var t = requireHelper('CommonTests');
var em = requirePO('Modals/Error');
var Chance = require('chance');
var dataSet = require('./AUTO-PMR-026.data');
var test = this;
test.id = 'AUTO-PMR-026';
test.requirements = 'SM-REQ-268';
test.description = 'The Application shall allow the internal user to calculate ratings for a print group in a single session.';
//Note: "Print Group" === "Distribution Group" === "Letter Group"

describe(test.id + ' - ' + test.requirements + ' - ' + test.description, function () {
    //TODO: Add function that will read BU from login API call and populate businessUnit variable that way
    var businessUnit = browser.params.businessUnit;
    var chance = new Chance();

    beforeAll(function () {
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();

        var recordQuery = 'select r.supplier as "SUPPLIER", r.date_rec as "DATE_REC", rs.letter_group as "DISTRIBUTION GROUP" from ri_record r inner join g_vendor g on g.v_number = r.supplier and g.business_unit = r.business_unit inner join g_vendor_report_setup rs on r.supplier = rs.supplier and r.business_unit = rs.business_unit where r.date_rec is not null and g.parent_v_number is null and rs.letter_group is not null and r.business_unit = \'' + businessUnit + '\'';
        sql.query(recordQuery).then(function (result) {
            since('No usable data returned from SQL query.').expect(result.length > 0).toBe(true);
            console.log('Size of returned results: ' + result.length);
            console.log('Sample line from DB: ' + JSON.stringify(result[0]));
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.input = {
                processBy: 'bySupplierRadio',
                supplierId: result[num]['SUPPLIER'],
                // supplierId: supplierId,
                month: ((result[num]['DATE_REC'].getMonth()) + 1),
                year: (result[num]['DATE_REC'].getFullYear()),
                distributionGroup: result[num]['DISTRIBUTION GROUP']
            };
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            // console.log('Input used: ' + JSON.stringify(result[num]));
        });
    });


    it('Should allow the user to calculate supplier rating with a Distribution Group', function () {
        var until = protractor.ExpectedConditions;
        browser.wait(until.elementToBeClickable(sideMenu.processMonthlyResultsLink), 15000, 'Element taking too long to appear in the DOM').then(function () {
            sideMenu.processMonthlyResultsLink.click();
        });

        processMonthlyResults.enterData(test.input);
        since('The value in the Distribution Group field does not match what the user typed: #{message}').expect(processMonthlyResults.distributionGroupField.getAttribute('value')).toBe(test.input.distributionGroup);
        processMonthlyResults.calculateButton.click();
        since('An error message displayed when there should\'t be one.').expect(em.scope.isPresent()).toBe(false);
    });

    using(dataSet, function (tab) {
        it('Should load the ' + tab.pageObj.name + ' tab after calculating rating with Distribution Group', function () {
        // it('Should use the given Supplier ID for all results returned in the ' + tab.pageObj.name + ' grid', function () {
            browser.getCurrentUrl().then(function (currentUrl) {
                if (currentUrl == tab.pageObj.url) {
                    //Do Nothing
                    console.log('Already on the ' + tab.pageObj.name + ' tab.');
                } else {
                    tab.link.click();
                }
            });

            since('The ' + tab.pageObj.name + ' tab did not load.').expect(tab.pageObj.scope.isPresent()).toBe(true);
        });

        using(tab.fields, function (field) {
            it(field.name + '\'s value is a number', function () {
                t.containsNumber(field);
            });
        });
    });
});

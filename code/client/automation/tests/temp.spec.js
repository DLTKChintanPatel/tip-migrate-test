//temp.js
var c = requireHelper('CommonTools');
var supplierCategory = requirePO('SupplierCategory');
var receiving = requirePO('SupplierCategory/Receiving');
var comments = requirePO('SupplierCategory/Comments');
var list = requirePO('SupplierCategory/List');
var po = requirePO('SupplierCategory/PO');
var blendedRating = requirePO('SupplierCategory/BlendedRating');
var processMonthlyResults = requirePO('ProcessMonthlyResults');
var receivingDelivery = requirePO('ProcessMonthlyResults/ReceivingDelivery');
var poDelivery = requirePO('ProcessMonthlyResults/PODelivery');
var receivingQuality = requirePO('ProcessMonthlyResults/ReceivingQuality');
var qualitative = requirePO('ProcessMonthlyResults/Qualitative');
var data = require('../data/databases/ora12cr2-dt/test_710/pmr001.module');
var ca = requirePO('CorrectiveAction');
var discrepancy = requirePO('CorrectiveAction/Discrepancy');
var supplierMaster = requirePO('SupplierMaster');
var smQuery = requirePO('SupplierMaster/Query');
var smGeneral = requirePO('SupplierMaster/General');
var smAddress = requirePO('SupplierMaster/Address');
var smCurrentRating = requirePO('SupplierMaster/CurrentRating');

var viewMonthlyResults = requirePO('ViewMonthlyResults');
var vmQuery = requirePO('ViewMonthlyResults/Query');
var vmSupplierList = requirePO('ViewMonthlyResults/SupplierList');
var vmBySupplier = requirePO('ViewMonthlyResults/BySupplier');
var vmByPartNumber = requirePO('ViewMonthlyResults/ByPartNumber');
var vmByCommodityCode = requirePO('ViewMonthlyResults/ByCommodityCode');
var em = requirePO('Modals/Error');
var general = requirePO('SupplierCategory/General');
var oneMonth = requirePO('ProcessMonthlyResults/OneMonth');
var threeMonth = requirePO('ProcessMonthlyResults/ThreeMonth');
var sixMonth = requirePO('ProcessMonthlyResults/SixMonth');
var twelveMonth = requirePO('ProcessMonthlyResults/TwelveMonth');
var sql = requireHelper('SQLTools');
var TipGrid = requirePO('TipGrid');
var go = requireHelper('Navigation');
var t = requireHelper('CommonTests');

// Load Chance
var Chance = require('chance');

describe('Temp Test', function () {
    var businessUnit = browser.params.businessUnit;
    // Instantiate Chance so it can be used
    var chance = new Chance();
    var test = this;
    test.input = {};
    test.expected = {};

    var date = new Date();
    var currentMonth = (date.getMonth() + 1).toString();
    var currentYear = date.getFullYear().toString();
    // var supplier = "ABBY''S ARTISTS";

    beforeAll(function () {
        //Get list of supplier + site code + most recent rating month/year combos that have not been rated for THIS month
        // var supplierQuery = 'select unique s.v_number as "SUPPLIER", s.site_code as "SITE CODE" from sr_vendor_rate s where s.v_number = \'' + supplier + '\' and business_unit = \'ORA\' and s.site_code is not null';
/* 
        var supplierQuery = 'select unique s.v_number as "SUPPLIER", s.site_code as "SITE CODE" from sr_vendor_rate s inner join g_vendor g on g.v_number = s.v_number and g.business_unit = s.business_unit where g.parent_v_number is null and s.site_code is not null and s.site_code <> \'N/A\' and s.business_unit = \'' + businessUnit + '\'';
        sql.query(supplierQuery).then(function (supplierResult) {
            // c.cleanseQueryData(supplierResult);
            // console.log('supplierResult: ', supplierResult);
            since('No usable data returned from SQL query.').expect(supplierResult.length > 0).toBe(true);
            console.log('Size of returned supplierResults: ' + supplierResult.length);
            var num = chance.integer({
                min: 0,
                max: supplierResult.length - 1
            });
            console.log('num: ', num);
            test.input = {
                // processBy: 'bySupplierRadio',
                supplierId: supplierResult[num]['SUPPLIER'],
                // month: supplierResult[num]['MONTH'],
                // year: supplierResult[num]['YEAR']
                siteCode: supplierResult[num]['SITE CODE']
            };
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
        });
 */
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
        // go.to(processMonthlyResults);
        go.to(discrepancy);
    });

    it('should display the most recent ratings on the Supplier Master - Current Rating tab', function () {
        // since('caNumberField did not display').expect(ca.caNumberField.isPresent()).toBe(true);
        // expect(ca.caNumberField.getText()).toBe('caNumberField value');
        // since('statusField did not display').expect(ca.statusField.isPresent()).toBe(true);
        // expect(ca.statusField.getText()).toBe('statusField value');
        // since('assignedToField did not display').expect(ca.assignedToField.isPresent()).toBe(true);
        // expect(ca.assignedToField.getText()).toBe('assignedToField value');
        // since('openAssignedToButton did not display').expect(ca.openAssignedToButton.isPresent()).toBe(true);
        // since('openDetailsButton did not display').expect(ca.openDetailsButton.isPresent()).toBe(true);
        // since('firstButton did not display').expect(ca.firstButton.isPresent()).toBe(true);
        // since('previousButton did not display').expect(ca.previousButton.isPresent()).toBe(true);
        // since('nextButton did not display').expect(ca.nextButton.isPresent()).toBe(true);
        // since('lastButton did not display').expect(ca.lastButton.isPresent()).toBe(true);
        // since('newButton did not display').expect(ca.newButton.isPresent()).toBe(true);
        // since('deleteButton did not display').expect(ca.deleteButton.isPresent()).toBe(true);
        // since('saveButton did not display').expect(ca.saveButton.isPresent()).toBe(true);
        // since('cancelButton did not display').expect(ca.cancelButton.isPresent()).toBe(true);
        // since('auditTrailButton did not display').expect(ca.auditTrailButton.isPresent()).toBe(true);
        // since('downloadReportButton did not display').expect(ca.downloadReportButton.isPresent()).toBe(true);
        // since('reassignButton did not display').expect(ca.reassignButton.isPresent()).toBe(true);
        // since('processButton did not display').expect(ca.processButton.isPresent()).toBe(true);

        expect(discrepancy.categoryCodeField.getAttribute('value')).toBe('test');
        expect(discrepancy.processCodeField.getAttribute('value')).toBe('test');
    });

    // it('should display the most recent ratings on the Supplier Master - Current Rating tab', function () {
        // console.log(test.input.supplierId);
        // vmQuery.supplierIdField.click().clear().sendKeys(test.input.supplierId);
        // vmQuery.okButton.click();

        // since(vmSupplierList.name + ' did not display as expected after searching for supplier ' + test.input.supplierId).expect(vmSupplierList.scope.isPresent()).toBe(true);

        // var supplierList = new TipGrid(vmSupplierList.supplierListGrid);
        // supplierList.selectRow({
        //     'Supplier': test.input.supplierId,
        //     'Site Code': test.input.siteCode
        // });

        // expect(vmBySupplier.scope.isPresent()).toBe(true);
        
    // });
});

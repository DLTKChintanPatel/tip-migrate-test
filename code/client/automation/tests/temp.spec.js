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
var supplierMaster = requirePO('SupplierMaster');
var smQuery = requirePO('SupplierMaster/Query');
var smGeneral = requirePO('SupplierMaster/General');
var smCurrentRating = requirePO('SupplierMaster/CurrentRating');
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

    beforeAll(function () {
        //Get list of supplier + site code + most recent rating month/year combos that have not been rated for THIS month
        var supplierQuery = 'select s.v_number as "SUPPLIER", s.site_code as "SITE CODE" from sr_vendor_rate s inner join g_vendor g on g.v_number = s.v_number and g.business_unit = s.business_unit where g.parent_v_number is null and s.site_code is not null and s.site_code <> \'N/A\' and s.business_unit = \'' + businessUnit + '\' and s.v_number not in (select s2.v_number from sr_vendor_rate s2 where s2.business_unit = s.business_unit and s2.site_code = s.site_code and s2.r_yr = \'' + currentYear + '\' and s2.r_mnt = \'' + currentMonth + ' \')';
        sql.query(supplierQuery).then(function (supplierResult) {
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

            //Get most recently calculated ratings for the chosen supplier and site code from above
            var ratingsQuery = 'select unique q.rating_type as "Rating Type", q.part_number as "Part Number", q.comm_ref as "Commodity Code", s.business_unit as "Business Unit", s.r_mnt as "Month", s.r_yr as "Year", a.ri_activity as "RI Activity", a.po_activity as "PO Activity", a.nc_activity as "NC Activity", s.overall as "Overall 1 Month", q.delivery_1_month as "Delivery 1 Month", s.q_overall as "Quality 1 Month", s.o_3_month as "Overall 3 Month Avg", q.delivery_3_month as "Delivery 3 Month Avg", s.q_3_month as "Quality 3 Month Avg", s.o_6_month as "Overall 6 Month Avg", q.delivery_6_month as "Delivery 6 Month Avg", s.q_6_month as "Quality 6 Month Avg", s.o_12_month as "Overall 12 Month Avg", q.delivery_12_month as "Delivery 12 Month Avg", s.q_12_month as "Quality 12 Month Avg" from sr_vendor_rate s inner join sr_vendor_rate_qm q on s.v_number = q.v_number and s.business_unit = q.business_unit and s.site_code = q.site_code and s.r_mnt = q.r_mnt and s.r_yr = q.r_yr inner join sr_vendor_rate_activity a on a.business_unit = s.business_unit and q.rate_fk = a.rate_fk where s.v_number = \'' + test.input.supplierId + '\' and s.site_code = \'' + test.input.siteCode + '\'  order by s.r_yr desc, s.r_mnt desc';
            sql.query(ratingsQuery).then(function (ratingsResults) {
                c.cleanseQueryData(ratingsResults);
                test.expected = ratingsResults[0];
                console.log('test.expected: ', test.expected);
            });
        });

        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
        go.to(smQuery);
    });

    it('should display the most recent ratings on the Supplier Master - Current Rating tab', function () {
        var supplierList = new TipGrid(smQuery.supplierMasterGrid);
        supplierList.selectRow({
            'Supplier': test.input.supplierId,
            'Site Code': test.input.siteCode
        });
        go.to(smCurrentRating);
        expect(smCurrentRating.businessUnitField.getAttribute('value')).toEqual(businessUnit);
        expect(smCurrentRating.riActivityField.getAttribute('value')).toEqual(test.expected['RI Activity']);
        expect(smCurrentRating.monthField.getAttribute('value')).toEqual(test.expected['Month'].toString());
        expect(smCurrentRating.yearField.getAttribute('value')).toEqual(test.expected['Year'].toString());
        expect(smCurrentRating.poActivityField.getAttribute('value')).toEqual(test.expected['PO Activity']);
        expect(smCurrentRating.ncActivityField.getAttribute('value')).toEqual(test.expected['NC Activity']);
        expect(smCurrentRating.overallOneMonthField.getAttribute('value')).toEqual(test.expected['Overall 1 Month']);
        expect(smCurrentRating.deliveryOneMonthField.getAttribute('value')).toEqual(test.expected['Delivery 1 Month']);
        expect(smCurrentRating.qualityOneMonthField.getAttribute('value')).toEqual(test.expected['Quality 1 Month']);
        expect(smCurrentRating.overallThreeMonthField.getAttribute('value')).toEqual(test.expected['Overall 3 Month Avg']);
        expect(smCurrentRating.deliveryThreeMonthField.getAttribute('value')).toEqual(test.expected['Delivery 3 Month Avg']);
        expect(smCurrentRating.qualityThreeMonthField.getAttribute('value')).toEqual(test.expected['Quality 3 Month Avg']);
        expect(smCurrentRating.overallSixMonthField.getAttribute('value')).toEqual(test.expected['Overall 6 Month Avg']);
        expect(smCurrentRating.deliverySixMonthField.getAttribute('value')).toEqual(test.expected['Delivery 6 Month Avg']);
        expect(smCurrentRating.qualitySixMonthField.getAttribute('value')).toEqual(test.expected['Quality 6 Month Avg']);
        expect(smCurrentRating.overallTwelveMonthField.getAttribute('value')).toEqual(test.expected['Overall 12 Month Avg']);
        expect(smCurrentRating.deliveryTwelveMonthField.getAttribute('value')).toEqual(test.expected['Delivery 12 Month Avg']);
        expect(smCurrentRating.qualityTwelveMonthField.getAttribute('value')).toEqual(test.expected['Quality 12 Month Avg']);
        expect(smCurrentRating.businessUnitField.getAttribute('value')).toBe("failure");
    });
});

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
    test.expected = [];


    beforeAll(function () {
        var recordQuery = 'select unique r.supplier as "SUPPLIER", s.po_number, s.po_line, s.SHIPMENT_NUM, to_char(s.schedule_date, \'MM/DD/YYYY\') as "SCHEDULE_DATE", to_char(s.schedule_date, \'mm\') as "MONTH", to_char(s.schedule_date, \'yyyy\') as "YEAR", s.DATE_MRP_NEEDED, s.DATE_ORG_PROMISED, p.QTY_EARLY, p.QTY_LATE, p.QTY_ORDERED, p.QTY_RECEIVED from ri_record r inner join g_vendor g on g.v_number = r.supplier and g.business_unit = r.business_unit inner join po_delivery p on p.po_number = r.po_number and p.business_unit = r.business_unit inner join ri_po_line_shipment s on s.po_number = r.po_number and s.business_unit = r.business_unit where g.parent_v_number is null and r.date_rec is not null and r.business_unit = \'' + businessUnit + '\' and r.po_number in (select p.PO_NUMBER from po_delivery where p.qty_received = p.qty_ordered and s.schedule_date < add_months(trunc(sysdate, \'mm\'),-1))';
        sql.query(recordQuery).then(function (result) {
            since('No usable data returned from SQL query.').expect(result.length > 0).toBe(true);
            console.log('Size of returned results: ' + result.length);
            var num = chance.integer({
                min: 0,
                max: result.length - 1
            });
            console.log('num: ', num);
            test.input = {
                processBy: 'bySupplierRadio',
                supplierId: result[num]['SUPPLIER'],
                month: result[num]['MONTH'],
                year: result[num]['YEAR']
            };
            console.log('Randomly Chosen Input: ' + JSON.stringify(test.input));
            console.log('First query result: ' + JSON.stringify(result[num]));
            // test.poNumber = result[num]['PO_NUMBER'];
            var dateForQuery = result[num]['SCHEDULE_DATE'];

            //subQuery1 pulls all POs for the given supplier that were completed in the month being calculated.
            var subQuery1 = 'select unique to_char(s.po_number) as "PO Number", to_char(s.po_line) as "PO Line", to_char(s.SHIPMENT_NUM) as "Shipment Number", to_char(s.schedule_date, \'MM/DD/YYYY\') as "Date Scheduled", to_char(s.date_mrp_needed, \'MM/DD/YYYY\') as "Date MRP Needed", to_char(s.date_org_promised, \'MM/DD/YYYY\') as "Date Originally Promised", to_char(p.QTY_EARLY) as "Quantity Early", to_char(p.QTY_LATE) as "Quantity Late", to_char(p.QTY_ORDERED) as "Quantity Ordered", to_char(p.QTY_RECEIVED) as "Quantity Received" from ri_record r inner join g_vendor g on g.v_number = r.supplier and g.business_unit = r.business_unit inner join po_delivery p on p.po_number = r.po_number and p.business_unit = r.business_unit inner join ri_po_line_shipment s on s.po_number = r.po_number and s.business_unit = r.business_unit where r.supplier = \'' + test.input.supplierId + '\' and r.business_unit = \'' + businessUnit + '\' and r.po_number in (select p.PO_NUMBER from po_delivery where p.qty_received = p.qty_ordered and s.schedule_date between trunc(to_date(\'' + dateForQuery + '\', \'MM/DD/YYYY\'), \'mm\') and last_day(to_date(\'' + dateForQuery + '\', \'MM/DD/YYYY\')))';
            sql.query(subQuery1).then(function(subResult1) {
                console.log('subResult1[0]: ', subResult1[0]);
                subResult1.forEach(function(row) {
                    test.expected.push(row);
                });
            });

            //subQuery2 pulls all POs for the given supplier that were NOT completed in or prior to the month being calculated.
            var subQuery2 = 'select unique to_char(s.po_number) as "PO Number", to_char(s.po_line) as "PO Line", to_char(s.SHIPMENT_NUM) as "Shipment Number", to_char(s.schedule_date, \'MM/DD/YYYY\') as "Date Scheduled", to_char(s.date_mrp_needed, \'MM/DD/YYYY\') as "Date MRP Needed", to_char(s.date_org_promised, \'MM/DD/YYYY\') as "Date Originally Promised", to_char(p.QTY_EARLY) as "Quantity Early", to_char(p.QTY_LATE) as "Quantity Late", to_char(p.QTY_ORDERED) as "Quantity Ordered", to_char(p.QTY_RECEIVED) as "Quantity Received" from ri_record r inner join g_vendor g on g.v_number = r.supplier and g.business_unit = r.business_unit inner join po_delivery p on p.po_number = r.po_number and p.business_unit = r.business_unit inner join ri_po_line_shipment s on s.po_number = r.po_number and s.business_unit = r.business_unit where r.supplier = \'' + test.input.supplierId + '\' and r.business_unit = \'' + businessUnit + '\' and r.po_number in (select p.PO_NUMBER from po_delivery where p.qty_received < p.qty_ordered and s.schedule_date <= last_day(to_date(\'' + dateForQuery + '\', \'MM/DD/YYYY\')))';
            sql.query(subQuery2).then(function(subResult2) {
                console.log('subResult2[0]: ', subResult2[0]);
                subResult2.forEach(function(row) {
                    test.expected.push(row);
                });
            });

        });
        // test.input = {
        //     processBy: "bySupplierRadio",
        //     supplierId: "1002",
        //     month: "5",
        //     year: "2018"
        // }
        // test.partNumber = 'JDJ101';

        //proceed with test:
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
        go.to(processMonthlyResults);
    });

    it('can check poDelivery grid', function () {
        // console.log(test.expected);
        // expect(2).toBe(1);
        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        go.to(poDelivery);

        var poGrid = new TipGrid(poDelivery.poDeliveryGrid);
        poGrid.mapColumns(["PO Number", "PO Line", "Shipment Number", "Date Scheduled", "Date MRP Needed", "Date Originally Promised", "Quantity Early", "Quantity Late", "Quantity Ordered", "Quantity Received"]).then(function (rows) {
            test.expected.forEach(function(expectedRow) {
                since('Row missing from PO Delivery grid: ' + JSON.stringify(expectedRow)).expect(rows.includes(expectedRow)).toBe(true);
            });

            // expect((rows.filter(row => row["Part Number"] == test.partNumber)).length > 0).toBe(true);
            // console.log('rows.filter(row => row["Part Number"] == test.partNumber): ', rows.filter(row => row["Part Number"] == test.partNumber));
        });
    });
});

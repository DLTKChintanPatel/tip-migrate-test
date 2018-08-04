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
    // Instantiate Chance so it can be used
    var chance = new Chance();
    var test = this;


    beforeEach(function () {
        //get data before trying test:
        // var query = 'select supplier,part_number,date_rec from ri_record where business_unit = \'ORA\' and part_number is not null and date_rec is not null and supplier is not null order by date_rec';
        // // var query = 'select * from ri_record where qty_destroyed > 0';
        // sql.query(query).then(function (result) {
        //     self.data = result;
        //     console.log('Size of returned results: ' + result.length);
        //     var num = chance.integer({min:0,max:result.length-1});
        //     console.log('num: ', num);
        //     self.input = {
        //         processBy: 'byPartNumberRadio',
        //         supplierId: result[num]['SUPPLIER'],
        //         partNumber: result[num]['PART_NUMBER'],
        //         month: ((result[num]['DATE_REC'].getMonth()) + 1),
        //         year: (result[num]['DATE_REC'].getFullYear())
        //     };
        // });
        // console.log('data: ', data[0]);

        //proceed with test:
        browser.waitForAngularEnabled(false);
        loginPage.fullLogin();
        go.to(processMonthlyResults);
    });

    it('can navigate properly', function () {
        test.input = {
            processBy: 'bySupplierRadio',
            supplierId: 1013,
            month: 4,
            year: 2018
        };

        var field = {
            name: 'PO Line Rating Field',
            elem: poDelivery.poLineRatingField
        };

        console.log("Started test");

        // go.to(smGeneral);

        processMonthlyResults.enterData(test.input);
        processMonthlyResults.calculateButton.click();
        go.to(poDelivery);
        t.containsNumber(poDelivery.poLineRatingField);
        expect(poDelivery.scope.isPresent()).toBe(true);
        // t.containsNumber(field);
    });
});

// LINT_TAG 3A9BA9B31DCC9F75F923EB1D1D33843E525E6C623B3542B2EA2BB6D5851C8A24
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class BidCalculatorService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSupplierData(params) {
        //Sending List of supplierId s and a partNumber
        //Expecting a list of suppliers with
        // supplierId
        // supplierName
        // siteCodes
        // certified
        // ratingType
        // rating
        // certified discount value

        return this.dataService.getSupplierData(params).then(result => result.data)
            .then(data => {
                angular.forEach(data.siteRating, function (value, key) {
                    value.costFactor = Math.round(10000 / value.rating) / 100;
                    angular.forEach(params.supplierList, function (val, k) {
                        if (value.supplierId == val.supplierId) {
                            value.siteCode = val.siteCode;
                        }
                    });
                });
                return data;
            });
    }

    getPartInfo(params) {
        if (this.partNumber == "")
            return;
        //sends a part number,
        // recieves if valid, and if valid gets part number description and commodity code
        // return {"partNumber": params.partNumber, "partNumberDescription" : "This is a test.", "commodityCode": "some code"}
        return this.dataService.getPartInfo(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'supplierId',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'supplierName',
                "caption":      lang.SUPPLIER_NAME,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'certified',
                "caption":      lang.CERTIFIED,
                "allowEditing": true,
                "lookup":       {
                    "dataSource": [ 'T', 'F' ],
                },
            },
            {
                "alignment":    'center',
                "dataField":    'ratingType',
                "caption":      lang.RATING_TYPE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'rating',
                "caption":      lang.RATING,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'costFactor',
                "caption":      lang.COST_FACTOR,
                "allowEditing": false
            },
            {
                "alignment": 'center',
                "dataField": 'bidPrice',
                "dataType":  'number',
                "format":    "#,##0.##",
                "caption":   lang.BID_PRICE
            },
            {
                "alignment":    'center',
                "dataField":    'relativeCost',
                "caption":      lang.RELATIVE_COST,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'adjustedCost',
                "caption":      lang.ADJUSTED_COST,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'partNumber',
                "caption":      lang.PART_NUMBER,
                "allowEditing": false
            }
        ];
        return columns;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new BidCalculatorService(dataService);
    }
}

BidCalculatorService.factory.$inject = [ 'dataService' ];
export default BidCalculatorService;

// LINT_TAG F70349DFDE9B04493FE6A15D08FFE568EB215089648ED1AC854E952DEBF150A9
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
                    if (value.rating) {
                        value.costFactor = Math.round(10000 / value.rating) / 100;
                    } else {
                        value.costFactor = 0;
                    }
                    angular.forEach(params.supplierList, function (val, k) {
                        if (value.supplierId == val.supplierId) {
                            value.siteCode = val.siteCode;
                        }
                    });
                    if (value.siteCode == null) {
                        value.siteCode = "";
                    }
                });
                return data;
            });
    }

    getPartInfo(pn) {
        //sends a part number,
        // recieves if valid, and if valid gets part number description and commodity code
        // return {"partNumber": params.partNumber, "partNumberDescription" : "This is a test.", "commodityCode": "some code"}
        let userData = this.dataService.getUser().getUserData();
        let params = {
            "partNumber":         pn,
            "businessUnit":       userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit
        }; 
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
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'certified',
                "caption":      lang.CERTIFIED,
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType":     'boolean'
            },
            {
                "alignment":    'center',
                "dataField":    'ratingType',
                "caption":      lang.RATING_TYPE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'rating',
                "caption":      lang.RATING,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'costFactor',
                "caption":      lang.COST_FACTOR,
                "allowEditing": false,
                "cssClass":     'readonly'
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
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'adjustedCost',
                "caption":      lang.ADJUSTED_COST,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'certCreditAmount',
                "caption":      'certCreditAmount',
                "allowEditing": false,
                "cssClass":     'readonly',
                "visible":      false
            },
            {
                "alignment":    'center',
                "dataField":    'certCreditPercent',
                "caption":      'certCreditPercent',
                "allowEditing": false,
                "cssClass":     'readonly',
                "visible":      false
            },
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

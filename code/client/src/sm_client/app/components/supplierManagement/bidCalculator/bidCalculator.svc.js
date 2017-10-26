'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class BidCalculatorService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    getSupplierData(params) {

        //TempData
        var tempList = [ {
            supplierId : 1,
            supplierName : 'AJAX',
            siteCode : '',
            siteCodeList: [
                {name : 'spot1', id : 1 }
            ],
            partNumber : params.partNumber,
            certified : true,
            ratingType : 'Supplier',
            rating : 100,
        },
        {
            supplierId : 2,
            supplierName : 'ACME',
            siteCode : 'test',
            siteCodeList: [
                {name : 'spotA', id : 2 },
                {name : 'spotB', id : 3 },
                {name : 'spotC', id : 4 }
            ],
            partNumber : params.partNumber,
            certified : false,
            ratingType : 'Supplier',
            rating : 100,
        },
        {
            supplierId : 3,
            supplierName : 'Woot',
            siteCode : '',
            siteCodeList: [
                {name : 'spot1a', id : 6 },
                {name : 'spot1b', id : 7 }
            ],
            partNumber : params.partNumber,
            certified : true,
            ratingType : 'Supplier',
            rating : 70,
        }];

        angular.forEach(tempList, function(value, key){
            value.costFactor = Math.round(10000/value.rating) /100;
            angular.forEach(params.supplierList, function(val, k){
                if (value.supplierId = val.supplierId){
                    value.siteCode = val.siteCode;                    
                }
            });
        });

        return tempList;
        
        //Sending List of supplierId s and a partNumber
        //Expecting a list of suppliers with 
            // supplierId
            // supplierName
            // siteCodes
            // certified
            // ratingType
            // rating
            // certified discount value
        var list = this.dataService.getSupplierData(params).then(result => result.data);
        
        

        angular.forEach(list, function(value, key){
            value.costFactor = Math.round(10000/value.rating) /100;
            angular.forEach(params.supplierList, function(val, k){
                if (value.supplierId = val.supplierId){
                    value.siteCode = val.siteCode;                    
                }
            });
        });

        return list;
    }

    getPartInfo(params){
        if (this.partNumber == "")
            return;
        //sends a part number,
        // recieves if valid, and if valid gets part number description and commodity code
        return {"partNumber": params.partNumber, "partNumberDescription" : "This is a test.", "commodityCode": "some code"}
        return this.dataService.getPartInfo(params).then(result => result.data);
    }

    getGridColumns(lang){
         let columns = [
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            },
            {            
                alignment: 'center',
                dataField: 'supplierId',
                caption: lang.SUPPLIER
            }, 
            {
                alignment: 'center',
                dataField: 'supplierName',
                caption: lang.SUPPLIER_NAME,
                allowEditing: false
            }, 
            {
                alignment: 'center',
                dataField: 'certified',
                caption: lang.CERTIFIED,
                allowEditing: false
            },          
            {
                alignment: 'center',
                dataField: 'ratingType',
                caption: lang.RATING_TYPE,
                allowEditing: false
            }, 
            {
                alignment: 'center',
                dataField: 'rating',
                caption: lang.RATING,
                allowEditing: false
            }, 
            {
                alignment: 'center',
                dataField: 'costFactor',
                caption: lang.COST_FACTOR,
                allowEditing: false
            }, 
            {
                alignment: 'center',
                dataField: 'bidPrice',
                dataType: 'number',
                format: { type: 'fixedPoint', precision: 2 },
                caption: lang.BID_PRICE
            }, 
            {
                alignment: 'center',
                dataField: 'relativeCost',
                caption: lang.RELATIVE_COST,
                allowEditing: false
            }, 
            {
                alignment: 'center',
                dataField: 'adjustedCost',
                caption: lang.ADJUSTED_COST,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER,
                allowEditing: false
            }
        ];
        return columns;
    }

    

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new BidCalculatorService(dataService);
    }
}

BidCalculatorService.factory.$inject = ['dataService'];
export default BidCalculatorService;

'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class BidCalculatorService {

    constructor(dataService) {
        this.dataService = dataService;
    }

getSupplierData(supplierSiteCodeList, partNumber) {

        //TempData
        var tempList = [ {
            supplierId : 1,
            supplierName : 'AJAX',
            siteCode : '',
            siteCodeList: [
                {name : 'spot1', id : 1 }
            ],
            partNumber : partNumber,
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
            partNumber : partNumber,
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
            partNumber : partNumber,
            certified : true,
            ratingType : 'Supplier',
            rating : 70,
        }];

        angular.forEach(tempList, function(value, key){
            value.costFactor = Math.round(10000/value.rating) /100;
            angular.forEach(supplierSiteCodeList, function(val, k){
                if (value.supplierId = val.supplierId){
                    value.siteCode = val.siteCode;                    
                }
            });
        });

        return tempList;
        

        var params = {partNumber, supplierSiteCodeList};
        //Sending List of supplierId s and a partNumber
        //Expecting a list of suppliers with 
            // supplierId
            // supplierName
            // siteCodes
            // certified
            // ratingType
            // rating
        var list = this.dataService.getSupplierData(params).then(result => result.data);
        
        

        angular.forEach(list, function(value, key){
            value.costFactor = Math.round(10000/value.rating) /100;
            angular.forEach(supplierSiteCodeList, function(val, k){
                if (value.supplierId = val.supplierId){
                    value.siteCode = val.siteCode;                    
                }
            });
        });

        return list;
    }

    getGridColumns(){
         let columns = [
            {            
                alignment: 'center',
                dataField: 'supplierId',
                caption: 'Supplier',
                dataType: 'number',
            }, 
            {
                alignment: 'center',
                dataField: 'supplierName',
                caption: 'Supplier Name',
                allowEditing: false
            }, 
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: 'Site Code'
            },
            {
                alignment: 'center',
                dataField: 'certified',
                caption: 'Certified',
                allowEditing: false
            },          
            {
                alignment: 'center',
                dataField: 'ratingType',
                caption: 'Rating Type',
                allowEditing: false
            }, 
            {
                alignment: 'center',
                dataField: 'rating',
                caption: 'Rating',
                allowEditing: false
            }, 
            {
                alignment: 'center',
                dataField: 'costFactor',
                caption: 'Cost Factor',
                allowEditing: false
            }, 
            {
                alignment: 'center',
                dataField: 'bidPrice',
                dataType: 'number',
                format: { type: 'fixedPoint', precision: 2 },
                caption: 'Bid Price'
            }, 
            {
                alignment: 'center',
                dataField: 'relativeCost',
                caption: 'Relative Cost',
                allowEditing: false
            }, 
            {
                alignment: 'center',
                dataField: 'adjustedCost',
                caption: 'Adjusted Cost',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: 'Part #',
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

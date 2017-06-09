'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class SupplierCategoryService {

    constructor(dataService) {
        this.dataservice = dataService;
    }

    getDispositionScaleFactorsGridColumns(){
         let columns = [
            {
                
                alignment: 'center',
                dataField: 'vendorType',
                caption: 'NC Disposition'
            }, 
            {
                alignment: 'center',
                dataField: 'vendorTypeDesc',
                caption: 'Scale Factor'
            }
        ];
        return columns;
    }

    getListGridColumns(){
         let columns = [
            {
                
                alignment: 'center',
                dataField: 'vendorType',
                caption: 'SR Category'
            }, 
            {
                alignment: 'center',
                dataField: 'vendorTypeDesc',
                caption: 'Description'
            }, 
            {
                alignment: 'center',
                dataField: 'vendorTypeDesc',
                caption: 'Revision'
            }, 
            {
                alignment: 'center',
                dataField: 'vendorTypeDesc',
                caption: 'Revised By'
            }, 
            {
                alignment: 'center',
                dataField: 'vendorTypeDesc',
                caption: 'Date Revised'
            }
        ];
        return columns;
    }
   
    getReceivingScaleFactorsGridColumns(){
         let columns = [
            { 
                alignment: 'center',
                dataField: 'vendorType',
                caption: 'Days(Early/Late)'
            }, 
            {
                alignment: 'center',
                dataField: 'vendorTypeDesc',
                caption: 'Scale Factor'
            }
        ];
        return columns;
    }

     getPOScaleFactorsGridColumns(){
         let columns = [
            { 
                alignment: 'center',
                dataField: 'vendorType',
                caption: 'Days(Early/Late)'
            }, 
            {
                alignment: 'center',
                dataField: 'vendorTypeDesc',
                caption: 'Scale Factor'
            }
        ];
        return columns;
    }

    getHistoryGridColumns(){
         let columns = [
            {
                
                alignment: 'center',
                dataField: 'vendorType',
                caption: 'SR Category'
            }, 
            {
                alignment: 'center',
                dataField: 'vendorTypeDesc',
                caption: 'Description'
            }, 
            {
                alignment: 'center',
                dataField: 'vendorTypeDesc',
                caption: 'Revision'
            }, 
            {
                alignment: 'center',
                dataField: 'vendorTypeDesc',
                caption: 'Revised By'
            }, 
            {
                alignment: 'center',
                dataField: 'vendorTypeDesc',
                caption: 'Date Revised'
            },
            {
                alignment: 'center',
                dataField: 'vendorTypeDesc',
                caption: 'Use NC Disposition Scale Factor'
            }, 
            {
                alignment: 'center',
                dataField: 'vendorTypeDesc',
                caption: 'Date Type'
            }
        ];
        return columns;
    }
    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SupplierCategoryService(dataService);
    }
}

SupplierCategoryService.factory.$inject = ['dataService'];
export default SupplierCategoryService;

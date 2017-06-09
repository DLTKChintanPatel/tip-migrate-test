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
    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SupplierCategoryService(dataService);
    }
}

SupplierCategoryService.factory.$inject = ['dataService'];
export default SupplierCategoryService;

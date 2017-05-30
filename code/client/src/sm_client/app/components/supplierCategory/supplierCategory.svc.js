'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class SupplierCategoryService {

    constructor(dataService) {
        this.dataservice = dataService;
    }

   
    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SupplierCategoryService(dataService);
    }
}

SupplierCategoryService.factory.$inject = ['dataService'];
export default SupplierCategoryService;

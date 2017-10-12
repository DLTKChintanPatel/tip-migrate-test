'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class BySupplierService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new BySupplierService(dataService);
    }
}

BySupplierService.factory.$inject = ['dataService', 'viewMonthlyResults'];
export default BySupplierService;

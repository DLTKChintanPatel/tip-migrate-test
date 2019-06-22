'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class SupplierGridViewService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SupplierGridViewService(dataService);
    }
}

SupplierGridViewService.factory.$inject = ['dataService', 'viewMonthlyResults'];
export default SupplierGridViewService;

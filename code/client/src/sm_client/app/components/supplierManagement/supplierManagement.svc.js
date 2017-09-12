'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class SupplierManagementService {

    constructor(dataService) {
        this.dataservice = dataService;
    }


    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SupplierManagementService(dataService);
    }
}

SupplierManagementService.factory.$inject = ['dataService'];
export default SupplierManagementService;

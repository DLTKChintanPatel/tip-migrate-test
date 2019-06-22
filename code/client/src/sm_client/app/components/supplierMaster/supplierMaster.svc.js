'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class SupplierMasterService {

    constructor(dataService) {
        this.dataservice = dataService;
    }


    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SupplierMasterService(dataService);
    }

}

SupplierMasterService.factory.$inject = ['dataService'];
export default SupplierMasterService;

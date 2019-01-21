// LINT_TAG D992904F97848D3B12E273698F914DDA7AC642512D509FE3E33C057C60DD6A19
'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class IpMaintenanceService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new IpMaintenanceService(dataService);
    }
}

IpMaintenanceService.factory.$inject = ['dataService'];

export default IpMaintenanceService;

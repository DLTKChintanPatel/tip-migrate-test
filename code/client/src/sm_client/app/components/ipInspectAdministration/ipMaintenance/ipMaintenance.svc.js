// LINT_TAG FE10E17640EFDB56999E14B908DE294987B4E653EAA7E2A0FFB6104ABDCCC6F6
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

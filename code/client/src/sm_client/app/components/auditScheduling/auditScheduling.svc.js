'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class AuditSchedulingService {

    constructor(dataService) {
        this.dataservice = dataService;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new AuditSchedulingService(dataService);
    }
}

AuditSchedulingService.factory.$inject = ['dataService'];
export default AuditSchedulingService;
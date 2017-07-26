'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class AuditProcessService {

    constructor(dataService) {
        this.dataservice = dataService;
    }

    lockAudit(request) {
        return this.dataService.lockAudit(request).then(result => result.data);
    }
    
    unlockAudit(request) {
        return this.dataService.unlockAudit(request).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new AuditProcessService(dataService);
    }
}

AuditProcessService.factory.$inject = ['dataService'];
export default AuditProcessService;

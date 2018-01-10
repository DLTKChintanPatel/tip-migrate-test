'use strict';
import $log from 'hlog';

class AuditSchedulingQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    auditSchedulingQuery(request) {
        return this.dataService.auditSchedulingQuery(request).then(result => result.data);
    }


    static factory(dataService) {
        return new AuditSchedulingQueryService(dataService);
    }
}

AuditSchedulingQueryService.factory.$inject = ['dataService'];
export default AuditSchedulingQueryService;

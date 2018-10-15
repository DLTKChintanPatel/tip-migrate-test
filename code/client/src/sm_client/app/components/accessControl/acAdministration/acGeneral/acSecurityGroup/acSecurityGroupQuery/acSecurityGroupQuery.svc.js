// LINT_TAG 2E460E50679A769735CA9F351437D530EFBF8D7C2DBA567DB8713A8FAABAAD35
'use strict';
import $log from 'hlog';

class acSecurityGroupQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getSecurityGroupQueryResult(params) {
        return this.dataService.getSecurityGroupQueryResult(params).then(result => result.data);
    }

    static factory (dataService) {
        return new acSecurityGroupQueryService(dataService);
    }
}

acSecurityGroupQueryService.factory.$inject = ['dataService'];
export default acSecurityGroupQueryService;
// LINT_TAG 3BE22EF8BFBE9D8D55A03F895D81F49F1A24DCBCBC2EFA15889EAA8FAA41539D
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
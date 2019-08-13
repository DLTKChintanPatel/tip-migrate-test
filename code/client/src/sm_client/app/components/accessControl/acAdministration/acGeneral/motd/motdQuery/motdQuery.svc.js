// LINT_TAG 559CCDCB51BC44A4F13BDCC63F98D5664C0B6B6FD1D59F77E859A0F6BFD17FC4
'use strict';
import $log from 'hlog';

class MotdQueryService {
    constructor(dataService) {
        $log.info("MotdQueryService");
        this.dataService = dataService;
    }

    getMotdQueryResult(params) {
        return this.dataService.getMotdQueryResult(params).then(result => result.data);
    }

    static factory(dataService) {
        return new MotdQueryService(dataService);
    }
}

MotdQueryService.factory.$inject = [ 'dataService' ];

export default MotdQueryService;
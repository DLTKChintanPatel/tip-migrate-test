// LINT_TAG DD4C2CD35A90F1E1ACC28D548DC44D57B9FEFAB5E273BA8AE9982D0EAED93006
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
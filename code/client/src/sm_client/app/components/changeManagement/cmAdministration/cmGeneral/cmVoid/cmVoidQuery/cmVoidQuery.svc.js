// LINT_TAG 651EE30F67EF2214C5C801F680409DDD529BAA427BC43939D37BE07A05923023
'use strict';
import $log from 'hlog';

class cmVoidQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    runQuery(params) {
        return this.dataService.getCmVoidList(params).then(result => result.data);
    }

    static factory (dataService) {
        return new cmVoidQueryService(dataService);
    }
}

cmVoidQueryService.factory.$inject = [ 'dataService' ];
export default cmVoidQueryService;
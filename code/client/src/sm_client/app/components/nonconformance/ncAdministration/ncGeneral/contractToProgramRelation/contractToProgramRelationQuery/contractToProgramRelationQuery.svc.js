// LINT_TAG 57F96C846F6BF4960D81B10977A29DF2E6A5A28775E4A7849F92F42B36BFD35
'use strict';
import $log from 'hlog';

class contractToProgramRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new contractToProgramRelationQueryService(dataService);
    }
}

contractToProgramRelationQueryService.factory.$inject = ['dataService'];
export default contractToProgramRelationQueryService;
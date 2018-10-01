// LINT_TAG 36BF371F9D21206E543C344662057C89E7EE2C57790D1E424322B879F69CB055
'use strict';
import $log from 'hlog';

class programToProjectRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new programToProjectRelationQueryService(dataService);
    }
}

programToProjectRelationQueryService.factory.$inject = ['dataService'];
export default programToProjectRelationQueryService;
// LINT_TAG 6E85738F08A8D544CC480634D38D3149F54D2C24A907B6BDF01FC26E6425BAEB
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
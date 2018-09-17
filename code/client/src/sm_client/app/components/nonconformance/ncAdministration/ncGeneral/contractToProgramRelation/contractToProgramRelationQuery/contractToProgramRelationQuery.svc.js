// LINT_TAG D8FECA6678DC5B2D0CECC0AE7BE253D6C86E339E764D3D2F2D09273FE9ED1FA8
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
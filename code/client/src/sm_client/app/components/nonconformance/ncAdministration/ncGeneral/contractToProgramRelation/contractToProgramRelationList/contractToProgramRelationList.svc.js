// LINT_TAG 28DAEE8B43CFD2801C9913B39D893BD09CA541DC8C3C0159186859D9B5978E2B
'use strict';
import $log from 'hlog';

class contractToProgramRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new contractToProgramRelationListService(dataService);
    }
}

contractToProgramRelationListService.factory.$inject = ['dataService'];
export default contractToProgramRelationListService;
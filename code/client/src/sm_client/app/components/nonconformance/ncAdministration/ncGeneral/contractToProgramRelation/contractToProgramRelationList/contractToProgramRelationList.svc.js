// LINT_TAG A1964B4A695AAB0FFB7E6390615771AE3ECD6FE32BCA16FE26E04C660E5FC933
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
// LINT_TAG F26795A5A46730F9FB6EAB74E12A7F8EEAE44256D949233FED1E1C0CA57F31B6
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
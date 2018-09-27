// LINT_TAG 4ACADCE1CF3BF48FE9440179E519BB2760DF4A31B7438B01B1F9A5701F00DBB2
'use strict';
import $log from 'hlog';

class projectToNcrApprovalRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new projectToNcrApprovalRelationQueryService(dataService);
    }
}

projectToNcrApprovalRelationQueryService.factory.$inject = ['dataService'];
export default projectToNcrApprovalRelationQueryService;
// LINT_TAG 7793C7BE79A85F8DEDE8EA8B9F40EB2F4A706F1BECC88DDC6CEB792725486EFC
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
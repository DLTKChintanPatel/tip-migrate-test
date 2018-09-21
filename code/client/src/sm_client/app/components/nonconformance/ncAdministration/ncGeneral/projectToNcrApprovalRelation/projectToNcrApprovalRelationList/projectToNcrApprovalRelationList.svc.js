// LINT_TAG 92602BB38D1E203F5FE6890014B109226A892BDADAE5ABEA8C6AD14622FB541A
'use strict';
import $log from 'hlog';

class projectToNcrApprovalRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new projectToNcrApprovalRelationListService(dataService);
    }
}

projectToNcrApprovalRelationListService.factory.$inject = ['dataService'];
export default projectToNcrApprovalRelationListService;
// LINT_TAG CA6BCB7C609E5DD4B0091C8687E5B6679834BE8629A82F2D117CEC8F240F4E12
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
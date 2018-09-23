// LINT_TAG 63E52B47EB41867C176709A6CBF1304D37D6294C7A3ACDECA390037D0FE097CE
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
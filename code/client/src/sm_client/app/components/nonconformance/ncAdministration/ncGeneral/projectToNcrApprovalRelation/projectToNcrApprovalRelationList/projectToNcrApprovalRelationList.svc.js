// LINT_TAG A67A97AA3689D8AE94F58B637943081D9590322B3B4C9ECA53C261A1357A8BEC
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
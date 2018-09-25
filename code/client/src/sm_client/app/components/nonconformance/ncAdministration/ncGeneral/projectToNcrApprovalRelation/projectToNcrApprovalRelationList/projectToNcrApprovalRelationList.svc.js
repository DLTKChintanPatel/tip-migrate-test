// LINT_TAG AB3E8BA4A54A6FB8344706680104A6D6C28B075C3552F20821C32E4FAD2B2354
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
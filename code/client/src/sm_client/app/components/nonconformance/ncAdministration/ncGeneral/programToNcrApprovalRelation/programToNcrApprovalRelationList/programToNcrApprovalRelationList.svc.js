// LINT_TAG A8AFF0C43058707AA282B1733230A8CF551ADB1CCFB39BE56BCBEFAF2EE4F02E
'use strict';
import $log from 'hlog';

class programToNcrApprovalRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new programToNcrApprovalRelationListService(dataService);
    }
}

programToNcrApprovalRelationListService.factory.$inject = ['dataService'];
export default programToNcrApprovalRelationListService;
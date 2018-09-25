// LINT_TAG 92363233CA5F682E9ECF745FD3E5D7DB94957A86ECB04F36991696E8D45A4FBD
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
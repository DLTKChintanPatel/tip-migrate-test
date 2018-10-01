// LINT_TAG 426FD10EFD88C1D43CB5CFFF459D10AE45301294EFBD3CD6C1B732D8866B9DEB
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
// LINT_TAG 1FB7198503BD14AAF2E73B618C0407344BFCA6E74B105ABDAB19B5BCC425485E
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
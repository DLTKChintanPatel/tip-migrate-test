// LINT_TAG F64AEF666824B171914E452249B5B4564F197A56BF23E0DEFF31388D907CD3A3
'use strict';
import $log from 'hlog';

class programToNcrApprovalRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new programToNcrApprovalRelationQueryService(dataService);
    }
}

programToNcrApprovalRelationQueryService.factory.$inject = ['dataService'];
export default programToNcrApprovalRelationQueryService;
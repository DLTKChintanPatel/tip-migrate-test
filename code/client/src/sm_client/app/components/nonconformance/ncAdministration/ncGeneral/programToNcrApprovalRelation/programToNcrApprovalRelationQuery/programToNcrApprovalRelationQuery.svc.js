// LINT_TAG 5B794CE249F6CF07819DC0EF7163394B09AD70F7015BCCA7FEA4D731B27F27C0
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
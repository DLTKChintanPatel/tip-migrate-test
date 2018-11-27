// LINT_TAG B9058FE82A27ED87B4FE8531B51FEB8830597D79E1386C2A08D2E256F1B9A2B3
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
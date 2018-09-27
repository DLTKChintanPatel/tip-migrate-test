// LINT_TAG 20BB172A0E89191C844BED5E394AEA8D3003CF316F5F384AC35FEE30EC63AB2F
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
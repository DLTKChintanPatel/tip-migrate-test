// LINT_TAG CD1219BB337096CB246A8255C1EFA0D01F78FB76A3B395AC233404C828755D9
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
// LINT_TAG 6CD7E1349FEC426D0334896F9A4BB914E6215CA4820366FACB591D634FC172B5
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
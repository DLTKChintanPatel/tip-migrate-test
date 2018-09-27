// LINT_TAG 76894480EBEF52E973224BE587FBE17031EBBC0AFD1BA4BF5578780C4C88EDF6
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
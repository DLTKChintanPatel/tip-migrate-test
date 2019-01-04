// LINT_TAG E434640E78BD4A63CE4B49554FCBDCE37943478EB2C4CA59B3D659251A6E5003
'use strict';
import $log from 'hlog';

class dmDepartmentToApprovalRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new dmDepartmentToApprovalRelationQueryService(dataService);
    }
}

dmDepartmentToApprovalRelationQueryService.factory.$inject = ['dataService'];
export default dmDepartmentToApprovalRelationQueryService;
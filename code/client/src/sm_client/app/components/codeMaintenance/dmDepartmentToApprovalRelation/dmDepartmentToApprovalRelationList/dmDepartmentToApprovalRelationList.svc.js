// LINT_TAG C66DACFACE1901536434644396F9042EC29F44FE79BB8F49FE619122385DC8D8
'use strict';
import $log from 'hlog';

class dmDepartmentToApprovalRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new dmDepartmentToApprovalRelationListService(dataService);
    }
}

dmDepartmentToApprovalRelationListService.factory.$inject = ['dataService'];
export default dmDepartmentToApprovalRelationListService;
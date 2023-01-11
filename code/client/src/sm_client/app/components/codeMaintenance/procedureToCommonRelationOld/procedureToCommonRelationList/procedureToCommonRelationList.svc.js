// LINT_TAG C66DACFACE1901536434644396F9042EC29F44FE79BB8F49FE619122385DC8D8
'use strict';
import $log from 'hlog';

class procedureToCommonRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new procedureToCommonRelationListService(dataService);
    }
}

procedureToCommonRelationListService.factory.$inject = ['dataService'];
export default procedureToCommonRelationListService;
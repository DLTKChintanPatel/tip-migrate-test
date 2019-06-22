// LINT_TAG 20C3E8D9597F44A806FB03C980D3830428CA6E03114389C7651CEEBFEDFDCFD4
'use strict';
import $log from 'hlog';

class caTaskPlanTemplateQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new caTaskPlanTemplateQueryService(dataService);
    }
}

caTaskPlanTemplateQueryService.factory.$inject = ['dataService'];
export default caTaskPlanTemplateQueryService;

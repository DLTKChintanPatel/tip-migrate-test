// LINT_TAG 51BE3597E9F496C6D9EA470B1D3E895103EB8EA0507E664453DA8B92F74ACC50
'use strict';
import $log from 'hlog';

class dmTaskPlanTemplateListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new dmTaskPlanTemplateListService(dataService);
    }
}

dmTaskPlanTemplateListService.factory.$inject = ['dataService'];
export default dmTaskPlanTemplateListService;
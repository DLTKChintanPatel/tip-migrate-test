'use strict';
import $log from 'hlog';

class dmTaskPlanTemplateQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new dmTaskPlanTemplateQueryService(dataService);
    }
}

dmTaskPlanTemplateQueryService.factory.$inject = ['dataService'];
export default dmTaskPlanTemplateQueryService;
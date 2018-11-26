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
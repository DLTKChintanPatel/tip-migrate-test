'use strict';
import $log from 'hlog';

class ncTaskPlanTemplateListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTaskPlanTemplateListService(dataService);
    }
}

ncTaskPlanTemplateListService.factory.$inject = ['dataService'];
export default ncTaskPlanTemplateListService;
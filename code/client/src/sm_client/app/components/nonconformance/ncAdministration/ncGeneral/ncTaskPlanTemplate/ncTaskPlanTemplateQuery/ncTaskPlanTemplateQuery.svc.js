'use strict';
import $log from 'hlog';

class ncTaskPlanTemplateQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTaskPlanTemplateQueryService(dataService);
    }
}

ncTaskPlanTemplateQueryService.factory.$inject = ['dataService'];
export default ncTaskPlanTemplateQueryService;
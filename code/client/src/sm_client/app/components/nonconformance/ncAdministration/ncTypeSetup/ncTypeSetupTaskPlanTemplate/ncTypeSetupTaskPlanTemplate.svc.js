'use strict';
import $log from 'hlog';

class ncTypeSetupTaskPlanTemplateService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupTaskPlanTemplateService(dataService);
    }
}

ncTypeSetupTaskPlanTemplateService.factory.$inject = ['dataService'];
export default ncTypeSetupTaskPlanTemplateService;
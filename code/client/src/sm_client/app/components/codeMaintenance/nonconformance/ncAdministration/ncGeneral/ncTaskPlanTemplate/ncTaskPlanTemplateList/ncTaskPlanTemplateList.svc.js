// LINT_TAG 724A4DD3FFB086B76C27C874188763F5411AAF5D6CD4315015802C1DDEDC57F2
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
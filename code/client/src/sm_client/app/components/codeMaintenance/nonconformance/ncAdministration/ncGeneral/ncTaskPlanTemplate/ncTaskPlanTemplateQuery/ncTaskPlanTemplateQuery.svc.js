// LINT_TAG 4834154DADD76DA2C44A28F337F58BC28764F3B3D38FD2960905FC5E1A4254A0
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
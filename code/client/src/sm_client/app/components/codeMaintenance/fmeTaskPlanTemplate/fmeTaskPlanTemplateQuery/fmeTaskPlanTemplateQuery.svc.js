// LINT_TAG 9A637960F218115C2D982FB8C80ED161983060F71B156EBFD45B9FA59B33B682
'use strict';
import $log from 'hlog';

class fmeTaskPlanTemplateQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new fmeTaskPlanTemplateQueryService(dataService);
    }
}

fmeTaskPlanTemplateQueryService.factory.$inject = [ 'dataService' ];
export default fmeTaskPlanTemplateQueryService;
// LINT_TAG 27DF6C1552CA5CF03D314545F458AF37D72981A161CDBAF72CCCFBF9D7182C91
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
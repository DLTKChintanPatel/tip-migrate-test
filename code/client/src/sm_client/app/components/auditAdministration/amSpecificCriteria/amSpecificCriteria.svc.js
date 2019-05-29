// LINT_TAG 8345734E001DDA3FC0FFB4CDE69C78353D6860798DB54585DF4703AC3EB8D523
'use strict';
import $log from 'hlog';

class amSpecificCriteriaService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    queryAmSpecificCriteria(params) {
        return this.dataService.queryAmSpecificCriteria(params).then(data => data.data);
    }

    saveAmSpecificCriteria(params) {
        return this.dataService.updateAmSpecificCriteria(params).then(data => data.data);
    }

    deleteAmSpecificCriteria(params) {
        return this.dataService.updateAmSpecificCriteria(params).then(data => data.data);
    }

    static factory(dataService) {
        return new amSpecificCriteriaService(dataService);
    }
}

amSpecificCriteriaService.factory.$inject = [ 'dataService' ];
export default amSpecificCriteriaService;

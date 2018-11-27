// LINT_TAG C3242C99DC4EB179D1704B3BC0C1CD3E8A405B1E30F03C096BA66C8FD0FEB17A
'use strict';
import $log from 'hlog';

class factoryToDefectRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new factoryToDefectRelationQueryService(dataService);
    }
}

factoryToDefectRelationQueryService.factory.$inject = ['dataService'];
export default factoryToDefectRelationQueryService;
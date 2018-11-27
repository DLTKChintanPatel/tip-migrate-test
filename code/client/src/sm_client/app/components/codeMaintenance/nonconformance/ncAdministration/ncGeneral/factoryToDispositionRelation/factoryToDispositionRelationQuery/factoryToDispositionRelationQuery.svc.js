// LINT_TAG 1E9ACBDC0B25DB1E77CCD2A621EE47EBECEF3DABD31D663528E7A22FB13AAD7F
'use strict';
import $log from 'hlog';

class factoryToDispositionRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new factoryToDispositionRelationQueryService(dataService);
    }
}

factoryToDispositionRelationQueryService.$inject = ['dataService'];
export default factoryToDispositionRelationQueryService;
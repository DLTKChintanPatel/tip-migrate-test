// LINT_TAG 720361698D2303525077F3010475C89794D4B7250B8EAB5FC9530E11885BD8F6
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
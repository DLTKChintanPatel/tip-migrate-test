// LINT_TAG 37A9BC81E490E33BD1AE5A5FAFE641566E562B5B430FA65896902E165AC61566
'use strict';
import $log from 'hlog';

class factoryToOperationRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new factoryToOperationRelationQueryService(dataService);
    }
}

factoryToOperationRelationQueryService.$inject = ['dataService'];
export default factoryToOperationRelationQueryService;
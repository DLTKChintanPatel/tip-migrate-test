// LINT_TAG 46252E9E21A45649F37A8FA328264D1D3149D5AD5F0BF049690C70ED7D2C2A65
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
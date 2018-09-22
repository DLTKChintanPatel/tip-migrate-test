// LINT_TAG 6D6999D81196F3BA9CC68BCFF8C76537E168C558B38A8CC6D43C60A085D347F6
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
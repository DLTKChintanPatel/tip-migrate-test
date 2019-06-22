// LINT_TAG 75AC529FC086FCA17F4D7DB41E297B69211280BDBABA06F65F7767CC4F5945EF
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
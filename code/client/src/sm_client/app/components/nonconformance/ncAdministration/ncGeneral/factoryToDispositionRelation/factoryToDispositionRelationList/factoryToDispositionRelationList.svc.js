// LINT_TAG 6C3C5ECB627CAAA2040C2AEB2E34C05B3A5F74355825F910F202AAE2A027C860
'use strict';
import $log from 'hlog';

class factoryToDispositionRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new factoryToDispositionRelationListService(dataService);
    }
}

factoryToDispositionRelationListService.$inject = ['dataService'];
export default factoryToDispositionRelationListService;
// LINT_TAG 2FD42C64B0E5D111B564154AAA6D689EAE1282A7CA3E1DDA8424D1F6610CD45D
'use strict';
import $log from 'hlog';

class factoryToDefectRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new factoryToDefectRelationListService(dataService);
    }
}

factoryToDefectRelationListService.factory.$inject = ['dataService'];
export default factoryToDefectRelationListService;
// LINT_TAG 6EF9EEFAE840E0BB5A1A7C313FE4BC5BCF5879507026DFF44559483EAC53E89D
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
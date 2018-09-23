// LINT_TAG 7AE486764B6997879451BD765B5CF84358105649E0F95A2F57DE76D31E5728A7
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
// LINT_TAG E241BCDFE11D090373C8F65484F761BEDE2C7D45998626C60F9F0FFE2C5FE506
'use strict';
import $log from 'hlog';

class programToProjectRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new programToProjectRelationListService(dataService);
    }
}

programToProjectRelationListService.factory.$inject = ['dataService'];
export default programToProjectRelationListService;
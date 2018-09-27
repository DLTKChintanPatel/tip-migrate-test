// LINT_TAG 4791433D8CE363E2E21CCBCE1AE604E870A093E5F2BC48D03475BFF952C511BA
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
// LINT_TAG AFBF0C32D3EE4A53667A28DF3A3F796D5C23E9DE808A9009EB7FDE6A561FE910
'use strict';
import $log from 'hlog';

class projectToProgramRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new projectToProgramRelationListService(dataService);
    }
}

projectToProgramRelationListService.factory.$inject = ['dataService'];
export default projectToProgramRelationListService;
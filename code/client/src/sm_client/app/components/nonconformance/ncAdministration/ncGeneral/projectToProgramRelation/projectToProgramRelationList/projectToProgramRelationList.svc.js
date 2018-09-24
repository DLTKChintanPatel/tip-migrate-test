// LINT_TAG E9D2961A242A03D49EB5EC635E1526F8B67E30781B8ECA7FEE755C4F1C6DA5BC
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
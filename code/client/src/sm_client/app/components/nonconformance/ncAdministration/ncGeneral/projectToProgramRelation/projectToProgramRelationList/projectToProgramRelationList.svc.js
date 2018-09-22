// LINT_TAG ED473C11A57674C65E72C81AFA567D5D1DF1ED652B69E73EF51B0AD8D5EE3B3A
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
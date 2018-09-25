// LINT_TAG 78910E6DA4DED1B1132BAA84C51C049B039E16C9DBDE13DCF5E97039D0E8DECE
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
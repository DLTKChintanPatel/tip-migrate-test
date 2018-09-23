// LINT_TAG 33B98A2EBF9DA40BEE4BCD5A38D623A402C890D15FF46B3FFE5AFEBE2FC7A664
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
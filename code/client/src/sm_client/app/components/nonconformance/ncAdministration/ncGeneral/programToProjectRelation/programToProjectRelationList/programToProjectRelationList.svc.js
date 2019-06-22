// LINT_TAG C3AD00A0908E6C77E5B3FD1BF4EF75D5F18CA941776F6E723248DAAC60EBAD66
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
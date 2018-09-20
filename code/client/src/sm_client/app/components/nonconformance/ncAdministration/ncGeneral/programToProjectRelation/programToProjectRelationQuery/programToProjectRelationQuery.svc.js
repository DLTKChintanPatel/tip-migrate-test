'use strict';
import $log from 'hlog';

class programToProjectRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new programToProjectRelationQueryService(dataService);
    }
}

programToProjectRelationQueryService.factory.$inject = ['dataService'];
export default programToProjectRelationQueryService;
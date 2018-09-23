// LINT_TAG 683CFDBF5D729F65E5B92560D2A2D8DA7687BD077B4FFDE3482B3EA4C58E9333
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
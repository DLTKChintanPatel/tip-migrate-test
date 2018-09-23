// LINT_TAG BF5B42E5794B127FC73732370D37F9798B6102CCF5A410E2BD27D972BA4AC55A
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
// LINT_TAG 457E5CC56E7CCDBBC24B38F7F1A0720CBD47B51C7C6F2A3192278A96D1623A1
'use strict';
import $log from 'hlog';

class programToNcrApprovalRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new programToNcrApprovalRelationQueryService(dataService);
    }
}

programToNcrApprovalRelationQueryService.factory.$inject = ['dataService'];
export default programToNcrApprovalRelationQueryService;
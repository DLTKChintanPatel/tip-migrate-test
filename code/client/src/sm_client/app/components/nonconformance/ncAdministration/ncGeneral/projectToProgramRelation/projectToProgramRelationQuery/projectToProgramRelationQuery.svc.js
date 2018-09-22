// LINT_TAG 4A3DF2ACA52A436EF9BA0CBF07D1EDD199FE78D64A1B9AC2A5F2598599E96610
'use strict';
import $log from 'hlog';

class projectToProgramRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new projectToProgramRelationQueryService(dataService);
    }
}

projectToProgramRelationQueryService.factory.$inject = ['dataService'];
export default projectToProgramRelationQueryService;
// LINT_TAG 2849D7A2AB0AAED6FE9E7B7C4F2229F17BC0A9041B07B1BB4510B27659FFBD86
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
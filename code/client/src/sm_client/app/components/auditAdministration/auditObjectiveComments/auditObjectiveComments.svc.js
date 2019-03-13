// LINT_TAG 4A9F5C11D961B5D40B20C8112BE6A01AE9AF03F417903D891F8DD09BF8106200
'use strict';

class auditObjectiveCommentsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new auditObjectiveCommentsService(dataService);
    }
}

auditObjectiveCommentsService.factory.$inject = ['dataService'];
export default auditObjectiveCommentsService;
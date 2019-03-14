// LINT_TAG FF0584D1280754D48474C479E0B51AD0FF118BEE303E3301E6A863C42A6B239C
'use strict';

class auditObjectiveCommentsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new auditObjectiveCommentsService(dataService);
    }
}

auditObjectiveCommentsService.factory.$inject = ['dataService'];
export default auditObjectiveCommentsService;
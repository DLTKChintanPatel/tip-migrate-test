// LINT_TAG 8E4DF1977AF4714D393EF8208C68427C915B111FCE277238BBFE2B07851FFFD9
'use strict';

class ApqVoidRevisionReassignmentService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ApqVoidRevisionReassignmentService(dataService);
    }
}

ApqVoidRevisionReassignmentService.factory.$inject = [ 'dataService' ];

export default ApqVoidRevisionReassignmentService;
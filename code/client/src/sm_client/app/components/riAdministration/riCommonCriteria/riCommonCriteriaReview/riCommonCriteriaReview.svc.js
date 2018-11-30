// LINT_TAG F6E9AAD7B847E03A608599049262C08C170E2BD2A2E5289374092243888C3CC6
'use strict';

class riCommonCriteriaReviewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new riCommonCriteriaReviewService( dataService );
    }
}

riCommonCriteriaReviewService.factory.$inject = [ 'dataService' ];
export default riCommonCriteriaReviewService;

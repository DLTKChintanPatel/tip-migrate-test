// LINT_TAG 7247B7FC064A467628F5FAA25C03336E0D20715829B910130ACFB8AF1A549601
'use strict';

class riSpecificCriteriaReviewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new riSpecificCriteriaReviewService( dataService );
    }
}

riSpecificCriteriaReviewService.factory.$inject = [ 'dataService' ];
export default riSpecificCriteriaReviewService;

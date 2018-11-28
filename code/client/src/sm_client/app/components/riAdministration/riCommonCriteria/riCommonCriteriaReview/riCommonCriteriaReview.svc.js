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

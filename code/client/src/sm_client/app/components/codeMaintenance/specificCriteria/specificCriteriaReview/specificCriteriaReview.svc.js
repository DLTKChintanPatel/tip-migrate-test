'use strict';

class specificCriteriaReviewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        return new specificCriteriaReviewService( dataService );
    }
}

specificCriteriaReviewService.factory.$inject = [ 'dataService' ];
export default specificCriteriaReviewService;

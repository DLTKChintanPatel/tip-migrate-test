'use strict';

class specificCriteriaReviewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new specificCriteriaReviewService( dataService );
    }
}

specificCriteriaReviewService.factory.$inject = [ 'dataService' ];
export default specificCriteriaReviewService;

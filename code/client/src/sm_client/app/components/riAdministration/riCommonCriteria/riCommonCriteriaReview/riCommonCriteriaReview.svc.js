// LINT_TAG A7A0683EEB698B9C7B770D848EFB2CD27CD4BFD65F64D70EBB3D180C204F3061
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

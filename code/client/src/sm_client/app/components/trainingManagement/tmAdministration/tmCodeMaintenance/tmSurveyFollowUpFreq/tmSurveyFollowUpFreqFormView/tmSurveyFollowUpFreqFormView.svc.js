// LINT_TAG 322D3DDBDAE5659FE732C4A81E2C09A691824F3878F9ACEA9125CD37F3178AE7
'use strict';

class tmSurveyFollowUpFreqFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmSurveyFollowUpFreqFormViewService( dataService );
    }
}

tmSurveyFollowUpFreqFormViewService.factory.$inject = [ 'dataService' ];
export default tmSurveyFollowUpFreqFormViewService;

// LINT_TAG 1F385303F2887FD4837AF172FAB72DF013D3D1B8770BCFC3B2BF8B32377C5571
'use strict';

class tmSurveyFollowUpFreqListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmSurveyFollowUpFreqListService( dataService );
    }
}

tmSurveyFollowUpFreqListService.factory.$inject = [ 'dataService' ];
export default tmSurveyFollowUpFreqListService;
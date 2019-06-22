// LINT_TAG 44D7890C62D3297F77467F4CF8792A437AA3CB2E1B82F1EEF0D2F6021F01E06C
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
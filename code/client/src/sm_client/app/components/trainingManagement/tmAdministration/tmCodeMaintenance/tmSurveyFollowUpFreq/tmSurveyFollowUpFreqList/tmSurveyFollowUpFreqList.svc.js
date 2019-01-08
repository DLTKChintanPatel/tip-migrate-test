// LINT_TAG AC047AFE6D7618B2390B0F9F36530D27ED7E62FFEDDE3C0833D6528FBF609272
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
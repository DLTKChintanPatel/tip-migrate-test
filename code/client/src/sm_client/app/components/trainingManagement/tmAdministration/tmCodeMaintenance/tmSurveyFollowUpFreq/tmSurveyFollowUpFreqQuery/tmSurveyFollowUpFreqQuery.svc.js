// LINT_TAG F847F3E98B2F9E2C1572663BF9C4A8A36C08BD51D184AA2DC91876B2D0C6422B
'use strict';

class tmSurveyFollowUpFreqQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmSurveyFollowUpFreqQueryService( dataService );
    }
}

tmSurveyFollowUpFreqQueryService.factory.$inject = [ 'dataService' ];
export default tmSurveyFollowUpFreqQueryService;
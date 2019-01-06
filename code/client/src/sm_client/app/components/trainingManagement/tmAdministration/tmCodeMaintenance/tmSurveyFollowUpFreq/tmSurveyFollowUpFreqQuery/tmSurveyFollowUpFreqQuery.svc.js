// LINT_TAG A34717722F69B06E6B9C263981ECF3425E4C0B7FB1579CE2BCFFA858880379D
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
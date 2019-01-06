// LINT_TAG 6927CA78F43A3CB13566D6D6519AD084B17441F59120CCB78836C87498CBDDBD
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

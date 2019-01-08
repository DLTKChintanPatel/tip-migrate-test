// LINT_TAG CC29C952AF221F3703829FED32FA476314EA6242B53F7D6F18C53BC83442C076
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

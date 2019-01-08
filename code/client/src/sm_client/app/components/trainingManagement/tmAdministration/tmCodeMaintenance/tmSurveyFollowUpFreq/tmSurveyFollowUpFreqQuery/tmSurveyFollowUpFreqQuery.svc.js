// LINT_TAG C85A9683074F05F048FB81F14D760A1093CF78872B107E175E88B49CB523D223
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
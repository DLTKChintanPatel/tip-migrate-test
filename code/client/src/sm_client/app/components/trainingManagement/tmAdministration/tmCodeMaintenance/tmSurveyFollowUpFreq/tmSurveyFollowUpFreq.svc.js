// LINT_TAG 5C3303D30B5A23A2643796551283250368EFF5080E75FA7CFD8A85F7FCB7F435
'use strict';

class TmSurveyFollowUpFreqService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TmSurveyFollowUpFreqService( dataService );
    }
}

TmSurveyFollowUpFreqService.factory.$inject = [ 'dataService' ];
export default TmSurveyFollowUpFreqService;
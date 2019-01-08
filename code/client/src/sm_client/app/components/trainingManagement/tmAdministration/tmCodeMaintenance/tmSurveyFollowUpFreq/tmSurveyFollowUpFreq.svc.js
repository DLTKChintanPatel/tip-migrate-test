// LINT_TAG C56AD09763F9BCED24273C863A8316A1C4759267818AF6C62BFA9E4D2F403081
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
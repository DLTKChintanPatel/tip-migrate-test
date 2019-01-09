// LINT_TAG 2CCF718DCAE6AE42862A3C8223B1FF42242734A4DA14470B4A71AC0C62AF5B4A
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
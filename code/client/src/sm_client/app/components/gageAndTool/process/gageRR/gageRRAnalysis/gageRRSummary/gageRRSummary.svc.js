// LINT_TAG 4B291342B322BCFB97B87704A271F990628E09CFE72961267AB897FA5E9440E
'use strict';

class GageRRSummaryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GageRRSummaryService( dataService );
    }
}

GageRRSummaryService.factory.$inject = [ 'dataService' ];
export default GageRRSummaryService;

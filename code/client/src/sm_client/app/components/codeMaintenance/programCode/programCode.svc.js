// LINT_TAG F10641A2E11437ADBA3FC13383DA10EC6635F6767B08058A86DA447F1ADA8BB3
'use strict';

class ProgramCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProgramCodeService( dataService );
    }
}

ProgramCodeService.factory.$inject = [ 'dataService' ];
export default ProgramCodeService;
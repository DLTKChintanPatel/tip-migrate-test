// LINT_TAG CFEF6E39C382BFE6D6969E932BF5BF64102DE987FCB2C7A4746EAF46EC5B1615
'use strict';

class CauseCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CauseCodeService( dataService );
    }
}

CauseCodeService.factory.$inject = [ 'dataService' ];
export default CauseCodeService;
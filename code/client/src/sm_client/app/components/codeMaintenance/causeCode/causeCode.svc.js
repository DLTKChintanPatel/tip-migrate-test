// LINT_TAG EF6D72457C5934639C53E048E9F5EA070ED6F6CB9BE1543DED86B64B135E2553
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
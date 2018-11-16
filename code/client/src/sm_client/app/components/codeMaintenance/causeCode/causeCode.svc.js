// LINT_TAG FD6318062FD33B22208011C616E3705737A3B7C2A9292726292B76F55369088D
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
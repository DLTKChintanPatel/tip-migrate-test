// LINT_TAG 6119FCFDC1C3FB216BCBAE048212DDD4BE70A3AAA7FFDA8FDE94DD73C960017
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
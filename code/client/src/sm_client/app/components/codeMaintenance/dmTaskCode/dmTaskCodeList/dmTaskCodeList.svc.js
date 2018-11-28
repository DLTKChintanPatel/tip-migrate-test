// LINT_TAG C67B690CDBDA17830579CB137A4BF345A151A7AAE80D002463C20F6F642E77A5
'use strict';

class DMTaskCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DMTaskCodeService( dataService );
    }
}

DMTaskCodeService.factory.$inject = [ 'dataService' ];
export default DMTaskCodeService;
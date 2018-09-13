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
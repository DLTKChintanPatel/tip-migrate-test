'use strict';

class DispositionCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DispositionCodeService( dataService );
    }
}

DispositionCodeService.factory.$inject = [ 'dataService' ];
export default DispositionCodeService;
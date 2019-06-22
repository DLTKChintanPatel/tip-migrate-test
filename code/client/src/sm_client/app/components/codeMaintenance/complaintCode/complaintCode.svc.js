'use strict';

class ComplaintCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ComplaintCodeService( dataService );
    }
}

ComplaintCodeService.factory.$inject = [ 'dataService' ];
export default ComplaintCodeService;
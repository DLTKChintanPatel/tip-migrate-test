'use strict';

class DesignAuthorityService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DesignAuthorityService( dataService );
    }
}

DesignAuthorityService.factory.$inject = [ 'dataService' ];
export default DesignAuthorityService;
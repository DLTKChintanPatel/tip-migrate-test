// LINT_TAG 21056138532E659DC5030AE867409268F796526E833DF4D6FB6EF9E0B95B1C17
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
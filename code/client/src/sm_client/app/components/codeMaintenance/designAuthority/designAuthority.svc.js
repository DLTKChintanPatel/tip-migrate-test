// LINT_TAG 9F540A5D4839AB15F046F40EAB42D6901BC29FFF73AD65A6779B0139A9E99C5C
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
// LINT_TAG C553D8016EFACCC72BB30FFE0EEFC98D68AB598BABE5B4A40939936430294718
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
// LINT_TAG 20BCF5FD7BA1DB130D32A9054D92AC61E4D55AC1BFD07F04BA5EF24DCBEACCB9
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
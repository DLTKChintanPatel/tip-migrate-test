// LINT_TAG 3FBE0B456A282B48DE650FB76B5F6DD21E129A2C943447F8AFBB0F82F6411929
'use strict';

class PartGroupService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new PartGroupService( dataService );
    }
}

PartGroupService.factory.$inject = [ 'dataService' ];
export default PartGroupService;

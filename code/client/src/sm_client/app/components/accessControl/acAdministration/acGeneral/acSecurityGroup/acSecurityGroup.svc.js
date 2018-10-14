// LINT_TAG DAA1BD8B94CF3ABC4E804800187B6CDD5DC9E03971B6CAE88EB31C8F1D1B81CB
'use strict';

class AcSecurityGroupService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new AcSecurityGroupService( dataService );
    }
}

AcSecurityGroupService.factory.$inject = [ 'dataService' ];
export default AcSecurityGroupService;

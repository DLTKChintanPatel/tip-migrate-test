// LINT_TAG 7730102BA6584013C7FBA735A2D5F7925D06FEE3F54BBEF002A682DEECFF8274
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

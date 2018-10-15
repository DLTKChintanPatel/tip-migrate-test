// LINT_TAG 167EBEF111C2CEAEA5F0F0F5F498BB70A57E9F552D650EE3F9DE4F1C39A15CCE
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

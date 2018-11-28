// LINT_TAG C2EF3D969575F8211D8BA74FF5A286C083E7A14EA01A0D7E5F00827EFB2566D4
'use strict';

class NcEscalationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcEscalationService( dataService );
    }
}

NcEscalationService.factory.$inject = [ 'dataService' ];
export default NcEscalationService;

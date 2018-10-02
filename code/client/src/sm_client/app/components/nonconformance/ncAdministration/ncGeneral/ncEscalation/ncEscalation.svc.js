// LINT_TAG 41CCD941A9725BCE45DA60262593C883C3072F2BA19D5CDE20DEE6C7CFDC3E41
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

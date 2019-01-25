// LINT_TAG 43C9C953EAF8765C35B51FBEDB2ED5B7E1F60619785B374B8E490607C45BF019
'use strict';

class TmEscalationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TmEscalationService( dataService );
    }
}

TmEscalationService.factory.$inject = [ 'dataService' ];
export default TmEscalationService;
// LINT_TAG 177BF1C8A01576A5AD57C9B560ACE4EE687F07869B643011AC10937CF40389CD
'use strict';

class RSKEscalationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RSKEscalationService( dataService );
    }
}

RSKEscalationService.factory.$inject = [ 'dataService' ];
export default RSKEscalationService;

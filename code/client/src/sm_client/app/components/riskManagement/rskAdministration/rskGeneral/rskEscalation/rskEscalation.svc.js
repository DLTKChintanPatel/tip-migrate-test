// LINT_TAG 7B6991BF8C71E72DE15A3963A81A1924557363D07C99B74DDCCB1190E90CBF0C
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

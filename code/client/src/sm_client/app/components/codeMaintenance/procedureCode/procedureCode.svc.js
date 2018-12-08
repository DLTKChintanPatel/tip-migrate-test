// LINT_TAG 86DC71410364CD2D72AD3F00D7619B7A9A8E2FAD1C7B930A3FAB441542C7C308
'use strict';

class ProcedureCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProcedureCodeService( dataService );
        }
    
}

ProcedureCodeService.factory.$inject = [ 'dataService' ];
export default ProcedureCodeService;

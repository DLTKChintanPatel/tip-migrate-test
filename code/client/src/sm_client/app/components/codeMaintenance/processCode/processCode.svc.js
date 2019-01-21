// LINT_TAG 443851D1350FB8CAFF79FB941EAC93023781C685E6823FE3A67D17DC39F4E45C
'use strict';

class ProcessCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProcessCodeService( dataService );
    }
}

ProcessCodeService.factory.$inject = [ 'dataService' ];
export default ProcessCodeService;
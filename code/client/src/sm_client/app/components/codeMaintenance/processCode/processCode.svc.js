// LINT_TAG 1268C7F5CC9D6AD4480FE1EB4CE17A20B46FB8B0A9FFBC43D4A77044E036DFF3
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
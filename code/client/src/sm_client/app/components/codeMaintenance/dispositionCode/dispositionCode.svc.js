// LINT_TAG FC616FF55CCF98CC4567D6FA95501F9DCCC4A61BA631A8F96DFD69F18891306E
'use strict';

class DispositionCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DispositionCodeService( dataService );
    }
}

DispositionCodeService.factory.$inject = [ 'dataService' ];
export default DispositionCodeService;
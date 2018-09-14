// LINT_TAG E01DB0C03C540705DF5713094C0DC2546D264F8111B96AB8FCF8EF5AD3AC7874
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
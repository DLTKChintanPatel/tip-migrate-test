// LINT_TAG A9969A9483CFABE14A4AD7D2DEF76B144E47E9E8D98B4A3541A9A9CBE8593572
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
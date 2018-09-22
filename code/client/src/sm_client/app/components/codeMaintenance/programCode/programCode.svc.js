// LINT_TAG 6BBB728EDCEEB4C3B8FE8C6BF89C65C77AA7D9D9E9BD5C9EF029A4AF6769964B
'use strict';

class ProgramCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProgramCodeService( dataService );
    }
}

ProgramCodeService.factory.$inject = [ 'dataService' ];
export default ProgramCodeService;
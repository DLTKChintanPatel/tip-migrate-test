// LINT_TAG 601103FAE030B0FF49CB0726E1B7F9F9D60D48521400F40556B29F0C27509C07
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
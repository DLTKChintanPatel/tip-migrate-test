// LINT_TAG 3071A9B3AE1EAAC4B35139A7B277C44AC4094812D624F2C2C824B9381A9AC860
'use strict';

class ProgramToProjectRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProgramToProjectRelationService( dataService );
    }
}

ProgramToProjectRelationService.factory.$inject = [ 'dataService' ];
export default ProgramToProjectRelationService;

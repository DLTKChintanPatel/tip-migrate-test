// LINT_TAG 2EF3F59044688825E87338441BA2AB4D8AD0C1008AC76690F35E69590A173716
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

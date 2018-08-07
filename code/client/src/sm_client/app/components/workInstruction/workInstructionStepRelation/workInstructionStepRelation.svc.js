// LINT_TAG 21844CFDD597B5E9A21AC16412E986F26BECF3760919E2A43E4B301621D951AA
'use strict';

class workInstructionStepRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new workInstructionStepRelationService( dataService );
    }
}

workInstructionStepRelationService.factory.$inject = [ 'dataService' ];
export default workInstructionStepRelationService;
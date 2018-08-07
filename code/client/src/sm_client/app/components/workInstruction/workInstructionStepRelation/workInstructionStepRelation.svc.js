// LINT_TAG 3DF0604BC8987DDA08A7D813B4C348B1F51B1E0C380304FE607035D843FEF392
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
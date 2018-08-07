// LINT_TAG 5F5B749102350A46BE51D270B41B50B2B9111B0E72018AA31FAEF9A889380B30
'use strict';

class sfeWorkInstructionListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new sfeWorkInstructionListService( dataService );
    }
}

sfeWorkInstructionListService.factory.$inject = [ 'dataService' ];
export default sfeWorkInstructionListService;
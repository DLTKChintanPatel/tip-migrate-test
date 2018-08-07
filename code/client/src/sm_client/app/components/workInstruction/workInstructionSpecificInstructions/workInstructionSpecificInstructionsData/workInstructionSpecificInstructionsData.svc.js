// LINT_TAG F70F0B0DB919F573A74B05F27248B9A1CEBFAAF9BE626184AF09117BC7DA933F
'use strict';

class workInstructionSpecificInstructionsDataService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new workInstructionSpecificInstructionsDataService( dataService );
    }
}

workInstructionSpecificInstructionsDataService.factory.$inject = [ 'dataService' ];
export default workInstructionSpecificInstructionsDataService;
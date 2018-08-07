// LINT_TAG E6925CB156E97627FE7627E0FA036CF313BE4013F32027F6253D19F3A95BE3BB
'use strict';

class workInstructionSpecificInstructionsListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new workInstructionSpecificInstructionsListService( dataService );
    }
}

workInstructionSpecificInstructionsListService.factory.$inject = [ 'dataService' ];
export default workInstructionSpecificInstructionsListService;
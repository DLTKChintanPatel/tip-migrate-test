// LINT_TAG 3C04889F31E5F06915CC8C4948267AF2565C5F53849A627C92ECD28F04FBFE36
'use strict';

class workInstructionSpecificInstructionsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new workInstructionSpecificInstructionsService( dataService );
    }
}

workInstructionSpecificInstructionsService.factory.$inject = [ 'dataService' ];
export default workInstructionSpecificInstructionsService;
// LINT_TAG A24F7C255467B8887E7B17CC1D9F92B3B6E731798131B92E0DC9E1E476E286BA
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
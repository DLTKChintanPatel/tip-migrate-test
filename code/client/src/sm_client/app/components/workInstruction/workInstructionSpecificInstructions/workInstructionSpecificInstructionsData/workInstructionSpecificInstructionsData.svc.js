// LINT_TAG B08FFFD4BDC530D703CCC98114283D14BEBCB0AA4A83CB0D9FC9A403B1A27C3C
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
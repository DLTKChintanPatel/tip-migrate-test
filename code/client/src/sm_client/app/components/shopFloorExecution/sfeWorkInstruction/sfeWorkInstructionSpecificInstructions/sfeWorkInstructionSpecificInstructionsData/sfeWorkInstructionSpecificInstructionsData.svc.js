'use strict';

class sfeWorkInstructionSpecificInstructionsDataService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new sfeWorkInstructionSpecificInstructionsDataService( dataService );
    }
}

sfeWorkInstructionSpecificInstructionsDataService.factory.$inject = [ 'dataService' ];
export default sfeWorkInstructionSpecificInstructionsDataService;
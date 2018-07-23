'use strict';

class sfeWorkInstructionSpecificInstructionsListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new sfeWorkInstructionSpecificInstructionsListService( dataService );
    }
}

sfeWorkInstructionSpecificInstructionsListService.factory.$inject = [ 'dataService' ];
export default sfeWorkInstructionSpecificInstructionsListService;
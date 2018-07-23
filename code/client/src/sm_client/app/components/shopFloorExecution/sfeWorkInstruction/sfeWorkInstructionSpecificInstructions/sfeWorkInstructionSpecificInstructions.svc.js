'use strict';

class sfeWorkInstructionSpecificInstructionsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new sfeWorkInstructionSpecificInstructionsService( dataService );
    }
}

sfeWorkInstructionSpecificInstructionsService.factory.$inject = [ 'dataService' ];
export default sfeWorkInstructionSpecificInstructionsService;
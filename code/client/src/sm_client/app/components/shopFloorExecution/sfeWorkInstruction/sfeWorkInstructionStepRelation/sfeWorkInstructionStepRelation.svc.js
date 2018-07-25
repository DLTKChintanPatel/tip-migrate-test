'use strict';

class sfeWorkInstructionStepRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new sfeWorkInstructionStepRelationService( dataService );
    }
}

sfeWorkInstructionStepRelationService.factory.$inject = [ 'dataService' ];
export default sfeWorkInstructionStepRelationService;
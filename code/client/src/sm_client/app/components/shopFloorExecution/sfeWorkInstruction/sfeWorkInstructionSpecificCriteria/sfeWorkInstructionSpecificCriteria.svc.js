'use strict';

class sfeWorkInstructionSpecificCriteriaService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new sfeWorkInstructionSpecificCriteriaService( dataService );
    }
}

sfeWorkInstructionSpecificCriteriaService.factory.$inject = [ 'dataService' ];
export default sfeWorkInstructionSpecificCriteriaService;
'use strict';

class sfeWorkInstructionListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new sfeWorkInstructionListService( dataService );
    }
}

sfeWorkInstructionListService.factory.$inject = [ 'dataService' ];
export default sfeWorkInstructionListService;
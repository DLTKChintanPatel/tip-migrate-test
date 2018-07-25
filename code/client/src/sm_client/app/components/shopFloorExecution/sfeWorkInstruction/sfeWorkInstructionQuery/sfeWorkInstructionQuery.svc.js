'use strict';

class sfeWorkInstructionQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new sfeWorkInstructionQueryService( dataService );
    }
}

sfeWorkInstructionQueryService.factory.$inject = [ 'dataService' ];
export default sfeWorkInstructionQueryService;
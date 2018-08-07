// LINT_TAG 691E648672FAE0C45472837C928FCE3DFCD6EE9E15269C210D27C47985D676E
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
// LINT_TAG 6CA88EE69DAA080C92087A660859FCBEB10632EF05A928068D24A1570B7F1E5F
'use strict';

class workInstructionQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new workInstructionQueryService( dataService );
    }
}

workInstructionQueryService.factory.$inject = [ 'dataService' ];
export default workInstructionQueryService;
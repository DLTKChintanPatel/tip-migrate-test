// LINT_TAG CECC2DE85596164048492B867844EF9B72F220323B618AB11B784DD433B06623
'use strict';

class workInstructionSpecificInstructionsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new workInstructionSpecificInstructionsService( dataService );
    }
}

workInstructionSpecificInstructionsService.factory.$inject = [ 'dataService' ];
export default workInstructionSpecificInstructionsService;
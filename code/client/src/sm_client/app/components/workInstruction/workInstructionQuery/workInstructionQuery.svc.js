// LINT_TAG 6D81F1DEB74BE30B73AC838E671F5B59DDA9B2E1E2D404C4A4E55E0EEF31F958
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
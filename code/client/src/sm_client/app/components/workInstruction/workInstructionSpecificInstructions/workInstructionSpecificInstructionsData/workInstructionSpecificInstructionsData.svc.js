// LINT_TAG 2ED097A567450659C92FC7D31BC963A8746720304FE279FE92C9A6BBE684EEA8
'use strict';

class workInstructionSpecificInstructionsDataService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getAllCustomElements ( params ) {
        return this.dataService.getAllCustomElements( params ).then( result => result.data );
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new workInstructionSpecificInstructionsDataService( dataService );
    }
}

workInstructionSpecificInstructionsDataService.factory.$inject = [ 'dataService' ];
export default workInstructionSpecificInstructionsDataService;
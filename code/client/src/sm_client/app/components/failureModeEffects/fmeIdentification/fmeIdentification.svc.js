// LINT_TAG 1E2837D6ED2C94B42D9D49CD802B549090A4C5AECB2E87405E790CAE2B09BCAD
'use strict';

class FmeIdentificationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new FmeIdentificationService( dataService );
    }
}

FmeIdentificationService.factory.$inject = [ 'dataService' ];
export default FmeIdentificationService;

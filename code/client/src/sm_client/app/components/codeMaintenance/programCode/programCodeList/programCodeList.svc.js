// LINT_TAG 8007A1797D683ED08BFCEC925CDC8926575AE2D861B2FD21B1D4B2F006D272EE
'use strict';

class programCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeListService( dataService );
    }
}

programCodeListService.factory.$inject = [ 'dataService' ];
export default programCodeListService;
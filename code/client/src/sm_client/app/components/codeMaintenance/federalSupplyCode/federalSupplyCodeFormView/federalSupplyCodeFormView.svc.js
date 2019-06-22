// LINT_TAG 2E0BAC2CA43AEE5EB5A1D97C55F775F2C1A669F586D87D7B79DF8EF19D34BB99
'use strict';

class federalSupplyCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new federalSupplyCodeFormViewService( dataService );
    }
}

federalSupplyCodeFormViewService.factory.$inject = [ 'dataService' ];
export default federalSupplyCodeFormViewService;

// LINT_TAG 17BC97C7F38FF7676550BA02DE9C277117E2BD61A794EFDB3E9327A2F32BBE44
'use strict';

class federalSupplyCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new federalSupplyCodeListService( dataService );
    }
}

federalSupplyCodeListService.factory.$inject = [ 'dataService' ];
export default federalSupplyCodeListService;

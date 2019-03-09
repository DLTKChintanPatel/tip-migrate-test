// LINT_TAG 5DFEED7C8C9C6559DE40159D41B167D1CC7D5BE3534789415EBBA52D94F774C0
'use strict';

class snParamsOperationRoutesService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new snParamsOperationRoutesService( dataService );
    }
}

snParamsOperationRoutesService.factory.$inject = [ 'dataService' ];
export default snParamsOperationRoutesService;

// LINT_TAG 4A99AB2511C07407F0ED7646815300908E6B4DAD1A2966063171ED3BDEC5A580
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

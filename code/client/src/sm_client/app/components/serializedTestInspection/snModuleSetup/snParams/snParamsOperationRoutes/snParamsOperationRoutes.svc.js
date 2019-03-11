// LINT_TAG 1BC90948BEC9DAC2B14605C630F881E358C20B61A65724F1DD4D90A447367792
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

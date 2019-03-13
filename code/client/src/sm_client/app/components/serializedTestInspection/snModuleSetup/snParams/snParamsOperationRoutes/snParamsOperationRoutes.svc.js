// LINT_TAG 505C942ACF5DF48F386E9C97667B5E5C86D68B2D050F2E8A5D7D5263D6499FD6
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

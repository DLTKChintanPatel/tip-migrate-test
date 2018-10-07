// LINT_TAG 7A4FA982456FED98784BD52C2B34D48C3FB4031E0835A70B8CEC8D142E410236
'use strict';

class standardDispositionListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new standardDispositionListService( dataService );
    }
}

standardDispositionListService.factory.$inject = [ 'dataService' ];
export default standardDispositionListService;
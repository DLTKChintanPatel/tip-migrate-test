// LINT_TAG 577914743B09B3E3F41B007634C4DB02892E69D9FD82EBB39E7F29320DF4FE80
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
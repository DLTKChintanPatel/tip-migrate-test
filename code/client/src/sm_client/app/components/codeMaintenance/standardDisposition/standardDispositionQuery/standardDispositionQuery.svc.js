// LINT_TAG AA2291B985A9E1B62828E115B9E00F7A5D318BA19CD4EA15E76BE6D7149C1426
'use strict';

class standardDispositionQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new standardDispositionQueryService( dataService );
    }
}

standardDispositionQueryService.factory.$inject = [ 'dataService' ];
export default standardDispositionQueryService;
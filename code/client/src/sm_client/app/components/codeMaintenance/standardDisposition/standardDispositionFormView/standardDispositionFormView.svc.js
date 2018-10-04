// LINT_TAG 6A9A6DB8C17E2E481D4CB3F359D943EDE2856F3E948A6AE6F3ACB0978A3E2A05
'use strict';

class standardDispositionFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new standardDispositionFormViewService( dataService );
    }
}

standardDispositionFormViewService.factory.$inject = [ 'dataService' ];
export default standardDispositionFormViewService;
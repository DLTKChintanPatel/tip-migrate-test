// LINT_TAG 2935BCFBFF28CC89809BE279A6CB4E6202E7FD3767EC9620E461D01E36152E98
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
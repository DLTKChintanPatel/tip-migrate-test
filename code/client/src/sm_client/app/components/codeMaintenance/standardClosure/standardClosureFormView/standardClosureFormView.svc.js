// LINT_TAG 1E27E6454F2CF1A41D6B1F42C3D4437DCE6E523F832172490D91E15D6B9376D3
'use strict';

class standardClosureFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new standardClosureFormViewService( dataService );
    }
}

standardClosureFormViewService.factory.$inject = [ 'dataService' ];
export default standardClosureFormViewService;

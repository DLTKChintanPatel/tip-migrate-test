// LINT_TAG 3646B587968E90A6E80A2D9977EFD9A0992B1504F097245EA273D2EA4E2F9CAB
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

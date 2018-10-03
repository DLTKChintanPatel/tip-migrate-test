// LINT_TAG 9E7DCA781808FFF9809559F95FD3180EFFFA893332044F11CF83153FF183ABEC
'use strict';

class standardClosureQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new standardClosureQueryService( dataService );
    }
}

standardClosureQueryService.factory.$inject = [ 'dataService' ];
export default standardClosureQueryService;
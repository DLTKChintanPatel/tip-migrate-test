// LINT_TAG D0F5824B41DF3B0F7A250CA23B57B10A3D0E55865B68E8A3E62094E56EAE18A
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
// LINT_TAG F772725BEFE94257FC1826B889D128F0EEC5D61C56631EF2F2D18A0E1652343C
'use strict';

class standardClosureListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new standardClosureListService( dataService );
    }
}

standardClosureListService.factory.$inject = [ 'dataService' ];
export default standardClosureListService;
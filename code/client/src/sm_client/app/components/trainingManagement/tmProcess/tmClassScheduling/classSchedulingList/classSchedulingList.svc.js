// LINT_TAG 7445FE687BF2D5F1EC01B5847CDDC0AB4F5D3066E3F77731522B2A348B78A418
'use strict';

class classSchedulingListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new classSchedulingListService( dataService );
    }
}

classSchedulingListService.factory.$inject = [ 'dataService' ];
export default classSchedulingListService;

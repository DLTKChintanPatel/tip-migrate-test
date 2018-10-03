// LINT_TAG 6F2BECE43348DB7136123C88BA44FA62514BB5F083AC436F5F4D410D0B4DE30B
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
// LINT_TAG 9CA25CFD50D1EABD6B755FAB970E3CD599164582C5AA17C7B11DEC418D119802
'use strict';

class detectionControlFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new detectionControlFormViewService( dataService );
    }
}

detectionControlFormViewService.factory.$inject = [ 'dataService' ];
export default detectionControlFormViewService;

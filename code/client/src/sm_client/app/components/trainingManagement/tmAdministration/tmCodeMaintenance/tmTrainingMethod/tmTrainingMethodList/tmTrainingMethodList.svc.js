// LINT_TAG 75E0514CECC883C1EB691DE15BCA69E99748D4AFB14A9B6723D558BC9435B722
'use strict';

class tmTrainingMethodListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmTrainingMethodListService( dataService );
    }
}

tmTrainingMethodListService.factory.$inject = [ 'dataService' ];
export default tmTrainingMethodListService;
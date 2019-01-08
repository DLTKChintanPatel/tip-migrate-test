// LINT_TAG 4C4E34F648CBC366247F9139BBC24863AF27FDC3327D7C497B7B92BE2A67D212
'use strict';

class tmTrainingMethodQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmTrainingMethodQueryService( dataService );
    }
}

tmTrainingMethodQueryService.factory.$inject = [ 'dataService' ];
export default tmTrainingMethodQueryService;
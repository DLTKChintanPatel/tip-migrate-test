// LINT_TAG 962AED8540498AC229D8945B07FC475CD6028ED3D2AE90C73BD2494D01859AA6
'use strict';

class tmTrainingTypeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmTrainingTypeQueryService( dataService );
    }
}

tmTrainingTypeQueryService.factory.$inject = [ 'dataService' ];
export default tmTrainingTypeQueryService;
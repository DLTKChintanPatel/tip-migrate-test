// LINT_TAG D8B097C529CED846709AC3D6E58BD4F17CF1D1AA813EBECEE7BD36D93CD2970F
'use strict';

class programCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeQueryService( dataService );
    }
}

programCodeQueryService.factory.$inject = [ 'dataService' ];
export default programCodeQueryService;
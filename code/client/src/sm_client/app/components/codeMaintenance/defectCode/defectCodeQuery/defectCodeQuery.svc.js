// LINT_TAG 6FC89C3F54363158A5BD5A9A2D56437D17060F398C21C2A8973C01A61D722C45
'use strict';

class defectCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectCodeQueryService( dataService );
    }
}

defectCodeQueryService.factory.$inject = [ 'dataService' ];
export default defectCodeQueryService;
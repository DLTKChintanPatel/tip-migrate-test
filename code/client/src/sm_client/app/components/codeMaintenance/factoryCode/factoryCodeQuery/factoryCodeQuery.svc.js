// LINT_TAG 8828630FEEF7168B3F5AE1238099FF4F2AACBCDC0101EB49C869D895A2DD3C5B
'use strict';

class factoryCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new factoryCodeQueryService( dataService );
    }
}

factoryCodeQueryService.factory.$inject = [ 'dataService' ];
export default factoryCodeQueryService;

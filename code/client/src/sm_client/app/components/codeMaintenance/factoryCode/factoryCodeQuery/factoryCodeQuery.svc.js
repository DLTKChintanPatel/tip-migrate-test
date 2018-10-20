// LINT_TAG 2D5D55B2CF445B2B696D7D9897D396CFEA1DB94C24B16A40AAE6695B08684F2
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

// LINT_TAG D59F05AB25B92142BFCFE666039898B986B7D0EC431B671370763DB4C95A32F5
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

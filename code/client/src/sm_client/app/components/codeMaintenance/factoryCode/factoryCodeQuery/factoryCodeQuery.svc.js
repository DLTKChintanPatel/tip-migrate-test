// LINT_TAG BAE4733018081F8A906E977D978849FDB82680172AB00FB57F02C7491D393516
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

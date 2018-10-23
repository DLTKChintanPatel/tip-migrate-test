// LINT_TAG B997BF444B8B58C2BD1A5788DD7FAE2D4BDCA638B1381652C29782A0B4662193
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

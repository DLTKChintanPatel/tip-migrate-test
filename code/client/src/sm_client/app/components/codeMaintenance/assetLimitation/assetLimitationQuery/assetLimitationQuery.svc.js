// LINT_TAG F2E440B47F594F482920559D8C993C4509FD93002DC06EAED49BF3EFFC86CCB
'use strict';

class assetLimitationQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new assetLimitationQueryService( dataService );
    }
}

assetLimitationQueryService.factory.$inject = [ 'dataService' ];
export default assetLimitationQueryService;

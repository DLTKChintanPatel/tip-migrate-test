// LINT_TAG F966BBE73F76515D4CF8B9AE626DA3225C07B54E2DCBC71F9991E3638FA30DD3
'use strict';

class causeCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new causeCodeListService( dataService );
    }
}

causeCodeListService.factory.$inject = [ 'dataService' ];
export default causeCodeListService;
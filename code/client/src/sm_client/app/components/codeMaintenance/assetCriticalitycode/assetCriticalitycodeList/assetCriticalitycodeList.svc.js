// LINT_TAG 57E82753501AD6B1ABAF6C9A5A13C364EF8FAFCF1E0CA665E87044DC8EDC9C66
'use strict';

class assetCriticalitycodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new assetCriticalitycodeListService( dataService );
    }
}

assetCriticalitycodeListService.factory.$inject = [ 'dataService' ];
export default assetCriticalitycodeListService;

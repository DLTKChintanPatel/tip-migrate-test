// LINT_TAG 5CD6526094209474E82735D1FC9AF9731C71AE9F549AE322EF6151CC6540287E
'use strict';

class assetCriticalitycodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new assetCriticalitycodeQueryService( dataService );
    }
}

assetCriticalitycodeQueryService.factory.$inject = [ 'dataService' ];
export default assetCriticalitycodeQueryService;

// LINT_TAG B30A525C142880E3E333CA9D7176A01E3B1935A7A6C7076ABC88EECD118B0460
'use strict';

class commodityCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new commodityCodeQueryService( dataService );
    }
}

commodityCodeQueryService.factory.$inject = [ 'dataService' ];
export default commodityCodeQueryService;

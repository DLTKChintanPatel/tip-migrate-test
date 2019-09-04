'use strict';

class capabilityCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new capabilityCodeQueryService( dataService );
    }
}

capabilityCodeQueryService.factory.$inject = [ 'dataService' ];
export default capabilityCodeQueryService;
'use strict';

class correctiveActionCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new correctiveActionCodeQueryService( dataService );
    }
}

correctiveActionCodeQueryService.factory.$inject = [ 'dataService' ];
export default correctiveActionCodeQueryService;
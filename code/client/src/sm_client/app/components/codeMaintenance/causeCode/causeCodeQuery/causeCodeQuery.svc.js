'use strict';

class causeCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new causeCodeQueryService( dataService );
    }
}

causeCodeQueryService.factory.$inject = [ 'dataService' ];
export default causeCodeQueryService;
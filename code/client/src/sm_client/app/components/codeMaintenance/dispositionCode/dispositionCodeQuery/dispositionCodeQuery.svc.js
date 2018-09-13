'use strict';

class dispositionCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dispositionCodeQueryService( dataService );
    }
}

dispositionCodeQueryService.factory.$inject = [ 'dataService' ];
export default dispositionCodeQueryService;
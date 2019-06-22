'use strict';

class complaintCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new complaintCodeQueryService( dataService );
    }
}

complaintCodeQueryService.factory.$inject = [ 'dataService' ];
export default complaintCodeQueryService;
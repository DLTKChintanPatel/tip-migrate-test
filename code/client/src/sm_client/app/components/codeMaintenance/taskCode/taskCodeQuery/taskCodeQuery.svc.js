'use strict';

class taskCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new taskCodeQueryService( dataService );
    }
}

taskCodeQueryService.factory.$inject = [ 'dataService' ];
export default taskCodeQueryService;
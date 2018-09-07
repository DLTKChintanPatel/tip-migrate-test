'use strict';

class binLocationQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new binLocationQueryService( dataService );
    }
}

binLocationQueryService.factory.$inject = [ 'dataService' ];
export default binLocationQueryService;
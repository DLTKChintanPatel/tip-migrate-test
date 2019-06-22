'use strict';

class tmJobTypeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmJobTypeQueryService( dataService );
    }
}

tmJobTypeQueryService.factory.$inject = [ 'dataService' ];
export default tmJobTypeQueryService;